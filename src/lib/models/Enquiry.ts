/**
 * Enquiry.ts
 *
 * Mongoose model for travel enquiry submissions.
 *
 * Schema mirrors the BookingForm fields plus an auto-generated createdAt
 * timestamp. The model is cached on mongoose.models to prevent re-compilation
 * during Next.js hot-reloads in development.
 */
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IEnquiry extends Document {
  fullName: string;
  contactNumber: string;
  countryCode: string;
  email: string;
  dateOfTravel: Date;
  numberOfPeople: number;
  hotelCategory: "Standard" | "Deluxe" | "Luxury";
  numberOfChildren: number;
  createdAt: Date;
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    fullName: { type: String, required: true, trim: true },
    contactNumber: { type: String, required: true, trim: true },
    countryCode: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    dateOfTravel: { type: Date, required: true },
    numberOfPeople: { type: Number, required: true, min: 1 },
    hotelCategory: {
      type: String,
      required: true,
      enum: ["Standard", "Deluxe", "Luxury"],
    },
    numberOfChildren: { type: Number, required: true, min: 0, default: 0 },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

const Enquiry: Model<IEnquiry> =
  mongoose.models.Enquiry || mongoose.model<IEnquiry>("Enquiry", EnquirySchema);

export default Enquiry;
