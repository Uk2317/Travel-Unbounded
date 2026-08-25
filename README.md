# Travel Unbounded

**India's Most Trusted Experiential Travel Experts** — a full-stack travel company website built with Next.js, Tailwind CSS, and MongoDB.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)

---

## Overview

Travel Unbounded is a responsive travel website that showcases destination packages across India and internationally, tells the company story, and captures travel enquiries through a booking form that is stored in a MongoDB database and confirmed back to the user.

**Core flow:** Form → API → Server Validation → Database → Response → UI

## Live Demo

> 🌐 [Live Demo URL](https://your-vercel-deployment.vercel.app) _(update after deploying)_

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Database | MongoDB Atlas (free tier) |
| ODM | Mongoose |
| Hosting | Vercel |

## Features

- ✅ **Responsive design** — mobile, tablet, desktop
- ✅ **Home page** — hero section, India & International destination cards
- ✅ **About page** — company story, offices, why choose us
- ✅ **Contact page** — booking enquiry form with full validation
- ✅ **Client-side validation** — real-time feedback, loading state, success/error UI
- ✅ **Server-side validation** — API verifies all input independently
- ✅ **MongoDB persistence** — enquiries saved with `createdAt` timestamp
- ✅ **Bonus:** `GET /api/enquiry` endpoint to retrieve all submissions
- ✅ **Basic SEO** — page titles, meta descriptions per page
- ✅ **Reusable components** — `DestinationCard`, `BookingForm`, `Navbar`, `Footer`

## Project Structure

```
travel-unbounded/
├── src/
│   ├── app/
│   │   ├── api/enquiry/route.ts    # POST/GET enquiry API
│   │   ├── about/page.tsx          # About page
│   │   ├── contact/page.tsx        # Contact/Enquiry page
│   │   ├── page.tsx                # Home page
│   │   ├── layout.tsx              # Root layout (Navbar + Footer)
│   │   └── globals.css             # Global styles
│   ├── components/
│   │   ├── BookingForm.tsx         # Enquiry form with validation
│   │   ├── DestinationCard.tsx     # Reusable destination card
│   │   ├── DestinationSection.tsx  # Section wrapper with grid
│   │   ├── Footer.tsx              # Site footer
│   │   └── Navbar.tsx              # Responsive navigation
│   ├── data/
│   │   └── destinations.ts         # Static destination data
│   └── lib/
│       ├── mongodb.ts              # MongoDB connection helper
│       └── models/
│           └── Enquiry.ts          # Mongoose Enquiry model
├── .env.example                    # Environment variable template
├── .env.local                      # Local secrets (git-ignored)
├── next.config.ts                  # Next.js config
├── tailwind.config.ts              # Tailwind config
└── README.md
```

## Local Setup

### Prerequisites

- Node.js 18+ and npm
- A MongoDB Atlas free cluster (or local MongoDB instance)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/travel-unbounded.git
cd travel-unbounded

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local and add your MongoDB connection string
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Environment Variables

Create a `.env.local` file in the project root:

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB Atlas connection string | Yes (for form submissions) |

Example:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/travel-unbounded?retryWrites=true&w=majority
```

> ⚠️ If `MONGODB_URI` is not set, the app will still run but form submissions will fail with a server error.

## API

### `POST /api/enquiry`

Submit a travel enquiry.

**Request body:**
```json
{
  "fullName": "John Doe",
  "countryCode": "+91",
  "contactNumber": "9876543210",
  "email": "john@example.com",
  "dateOfTravel": "2026-12-15",
  "numberOfPeople": 2,
  "hotelCategory": "Deluxe",
  "numberOfChildren": 1
}
```

**Responses:**
- `201 Created` — `{ success: true, message: "...", enquiryId: "..." }`
- `400 Bad Request` — `{ success: false, message: "Validation failed.", errors: [...] }`
- `500 Internal Server Error` — `{ success: false, message: "..." }`

### `GET /api/enquiry` _(bonus)_

Returns the 100 most recent enquiries (sorted by `createdAt` descending).

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Add the `MONGODB_URI` environment variable in Vercel project settings
4. Deploy — Vercel auto-detects Next.js

### MongoDB Atlas

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a database user with read/write permissions
3. Whitelist `0.0.0.0/0` (or Vercel's IP range) in Network Access
4. Get the connection string and add it as `MONGODB_URI`

## Assumptions & Decisions

- **Next.js App Router** — chosen over Pages Router for modern conventions
- **TypeScript** — used throughout for type safety
- **Tailwind CSS** — utility-first styling for rapid, responsive development
- **Static destination data** — stored in `src/data/destinations.ts` as per assignment requirements (no database needed for destinations)
- **Mongoose ODM** — provides schema validation, connection pooling, and clean model definitions
- **No authentication** — the assignment is Phase 1 and doesn't require admin/auth features
- **Unsplash images** — used for destination cards (royalty-free, hotlinkable)
- **Bonus GET endpoint** — included for future admin page use

## Screenshots

| Home Page | About Page | Contact Form |
|-----------|-----------|--------------|
| ![Home](screenshots/home.png) | ![About](screenshots/about.png) | ![Contact](screenshots/contact.png) |

## License

This project was built as a full-stack developer assignment for Travel Unbounded.
