import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Enquiry from "@/lib/models/Enquiry";

// ──────────────────────────────────────────────
// Constants
// ──────────────────────────────────────────────
const ALLOWED_CATEGORIES: string[] = ["Standard", "Deluxe", "Luxury"];
type HotelCategory = "Standard" | "Deluxe" | "Luxury";

/** Simple rate-limit store keyed by IP. Resets every 15 minutes. */
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX = 5; // max 5 submissions per window

// ──────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────

/** Strip HTML tags and trim whitespace to prevent stored XSS. */
function sanitize(input: string): string {
  return input.replace(/<[^>]*>/g, "").trim();
}

interface EnquiryPayload {
  fullName?: unknown;
  contactNumber?: unknown;
  countryCode?: unknown;
  email?: unknown;
  dateOfTravel?: unknown;
  numberOfPeople?: unknown;
  hotelCategory?: unknown;
  numberOfChildren?: unknown;
}

/**
 * Server-side validation — never trust client input.
 * Returns sanitised values on success so callers don't re-read raw input.
 */
function validateEnquiry(data: EnquiryPayload): {
  valid: boolean;
  errors: string[];
  cleaned?: {
    fullName: string;
    contactNumber: string;
    countryCode: string;
    email: string;
    dateOfTravel: Date;
    numberOfPeople: number;
    hotelCategory: HotelCategory;
    numberOfChildren: number;
  };
} {
  const errors: string[] = [];

  // --- Full Name ---
  const fullName = typeof data.fullName === "string" ? sanitize(data.fullName) : "";
  if (fullName.length < 2) {
    errors.push("Full name is required and must be at least 2 characters.");
  }
  if (fullName.length > 100) {
    errors.push("Full name must be 100 characters or fewer.");
  }

  // --- Country Code ---
  const countryCode = typeof data.countryCode === "string" ? sanitize(data.countryCode) : "";
  if (!/^\+\d{1,4}$/.test(countryCode)) {
    errors.push("A valid country code is required (e.g. +91).");
  }

  // --- Contact Number ---
  const contactNumber = typeof data.contactNumber === "string" ? sanitize(data.contactNumber) : "";
  if (!/^\d{6,15}$/.test(contactNumber)) {
    errors.push("A valid contact number (6–15 digits) is required.");
  }

  // --- Email ---
  const email = typeof data.email === "string" ? sanitize(data.email).toLowerCase() : "";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errors.push("A valid email address is required.");
  }
  if (email.length > 254) {
    errors.push("Email address is too long.");
  }

  // --- Date of Travel ---
  let dateOfTravel: Date | null = null;
  if (typeof data.dateOfTravel !== "string" || !data.dateOfTravel) {
    errors.push("Date of travel is required.");
  } else {
    dateOfTravel = new Date(data.dateOfTravel);
    if (isNaN(dateOfTravel.getTime())) {
      errors.push("Date of travel is not a valid date.");
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (dateOfTravel <= today) {
        errors.push("Date of travel must be in the future.");
      }
      // Sanity check — no more than 2 years ahead
      const maxDate = new Date();
      maxDate.setFullYear(maxDate.getFullYear() + 2);
      if (dateOfTravel > maxDate) {
        errors.push("Date of travel must be within the next 2 years.");
      }
    }
  }

  // --- Number of People ---
  const numberOfPeople = typeof data.numberOfPeople === "number" ? data.numberOfPeople : NaN;
  if (!Number.isInteger(numberOfPeople) || numberOfPeople < 1) {
    errors.push("Number of people must be at least 1.");
  }
  if (numberOfPeople > 50) {
    errors.push("For groups larger than 50, please contact us directly.");
  }

  // --- Hotel Category ---
  const hotelCategory = typeof data.hotelCategory === "string" ? data.hotelCategory : "";
  if (!ALLOWED_CATEGORIES.includes(hotelCategory)) {
    errors.push(`Hotel category must be one of: ${ALLOWED_CATEGORIES.join(", ")}.`);
  }

  // --- Number of Children ---
  const rawChildren = data.numberOfChildren ?? 0;
  const numberOfChildren = typeof rawChildren === "number" ? rawChildren : NaN;
  if (!Number.isInteger(numberOfChildren) || numberOfChildren < 0) {
    errors.push("Number of children must be 0 or greater.");
  }
  if (numberOfChildren > numberOfPeople) {
    errors.push("Number of children cannot exceed number of people.");
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: [],
    cleaned: {
      fullName,
      contactNumber,
      countryCode,
      email,
      dateOfTravel: dateOfTravel!,
      numberOfPeople,
      hotelCategory: hotelCategory as HotelCategory,
      numberOfChildren,
    },
  };
}

// ──────────────────────────────────────────────
// Rate limiting
// ──────────────────────────────────────────────

function getClientIP(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }

  entry.count++;
  return false;
}

// ──────────────────────────────────────────────
// Route handlers
// ──────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    // Rate limit
    const ip = getClientIP(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many submissions. Please try again in a few minutes.",
        },
        { status: 429 }
      );
    }

    // Parse request body
    let body: EnquiryPayload;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    // Server-side validation + sanitisation
    const { valid, errors, cleaned } = validateEnquiry(body);
    if (!valid || !cleaned) {
      return NextResponse.json(
        { success: false, message: "Validation failed.", errors },
        { status: 400 }
      );
    }

    // Connect to database and persist
    await connectDB();

    const enquiry = await Enquiry.create({
      fullName: cleaned.fullName,
      contactNumber: cleaned.contactNumber,
      countryCode: cleaned.countryCode,
      email: cleaned.email,
      dateOfTravel: cleaned.dateOfTravel,
      numberOfPeople: cleaned.numberOfPeople,
      hotelCategory: cleaned.hotelCategory,
      numberOfChildren: cleaned.numberOfChildren,
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you! Our travel expert will contact you within 24 hours.",
        enquiryId: enquiry._id.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    // Log full error server-side, but return a safe message to the client
    console.error("Enquiry POST error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong while submitting your enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/enquiry — Bonus endpoint: returns recent enquiries.
 * In production this would be protected by authentication.
 */
export async function GET() {
  try {
    await connectDB();
    const enquiries = await Enquiry.find({})
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    return NextResponse.json({
      success: true,
      count: enquiries.length,
      enquiries,
    });
  } catch (error) {
    console.error("Enquiry GET error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Failed to retrieve enquiries." },
      { status: 500 }
    );
  }
}
