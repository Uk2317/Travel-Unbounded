# Travel Unbounded

A full-stack travel company website built with Next.js, Tailwind CSS, and MongoDB.

## Tech Stack

| Layer       | Technology                          |
| ----------- | ----------------------------------- |
| Framework   | Next.js 16 (App Router)             |
| Language    | TypeScript (strict mode)            |
| Styling     | Tailwind CSS 4                      |
| Database    | MongoDB Atlas (free tier)           |
| ODM         | Mongoose                            |
| Deployment  | Vercel                              |

## Pages

- **/** — Hero section, India & International destination cards, CTA
- **/about** — Company story, office locations (Bengaluru, Kochi, Nairobi), values
- **/contact** — Booking enquiry form with client + server validation

## API

| Endpoint             | Method | Description                              |
| -------------------- | ------ | ---------------------------------------- |
| `/api/enquiry`       | POST   | Submit a travel enquiry (validates, sanitises, persists) |
| `/api/enquiry`       | GET    | Retrieve recent enquiries (bonus)        |

## Project Structure

```
src/
├── app/
│   ├── api/enquiry/route.ts   # POST/GET API with validation & rate limiting
│   ├── about/page.tsx         # About page
│   ├── contact/page.tsx       # Contact page
│   ├── page.tsx               # Home page
│   ├── layout.tsx             # Root layout (Navbar + Footer + SEO)
│   ├── error.tsx              # Global error boundary
│   ├── not-found.tsx          # Custom 404 page
│   ├── loading.tsx            # Route transition loader
│   ├── robots.ts              # Dynamic robots.txt
│   ├── sitemap.ts             # Dynamic sitemap.xml
│   └── globals.css            # Global styles
├── components/
│   ├── BookingForm.tsx        # Enquiry form with validation + accessibility
│   ├── DestinationCard.tsx    # Reusable destination card
│   ├── DestinationSection.tsx # Section wrapper with responsive grid
│   ├── Footer.tsx             # Site footer
│   └── Navbar.tsx             # Responsive navigation
├── data/
│   └── destinations.ts        # Static destination data (10 destinations)
└── lib/
    ├── mongodb.ts             # MongoDB connection helper with caching
    └── models/
        └── Enquiry.ts         # Mongoose Enquiry schema & model
```

## Local Setup

```bash
# Clone the repository
git clone https://github.com/<your-username>/travel-unbounded.git
cd travel-unbounded

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local and add your MongoDB Atlas connection string

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable      | Description                       | Required |
| ------------- | --------------------------------- | -------- |
| `MONGODB_URI` | MongoDB Atlas connection string   | Yes      |

Example `.env.local`:
```
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/travel-unbounded?retryWrites=true&w=majority
```

## Deployment

1. Push code to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Add `MONGODB_URI` as an environment variable in Vercel project settings
4. Deploy — Vercel auto-detects Next.js

## Assumptions

- Destination and pricing data is static (stored in `src/data/destinations.ts`)
- No authentication or admin dashboard (Phase 1 scope)
- Rate limiting is in-memory (resets on server restart); use Redis for production
- GET `/api/enquiry` is unprotected — add auth before exposing publicly

## License

This project is licensed under the [MIT License](LICENSE).
