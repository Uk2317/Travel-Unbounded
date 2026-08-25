/**
 * DestinationCard.tsx
 *
 * Reusable card component that renders a single travel destination.
 * Displays an optimised image, destination name, short description,
 * INR-formatted starting price, and an "Enquire" CTA linking to the
 * contact page.
 *
 * Used by DestinationSection to render grids of destinations.
 */
import Image from "next/image";
import Link from "next/link";
import { Destination } from "@/data/destinations";

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  // Format price in Indian Rupee locale (e.g. ₹1,50,000)
  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(destination.price);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
      {/* Destination image with country badge overlay */}
      <div className="relative h-56 w-full">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm font-semibold text-emerald-700">
            {destination.country}
          </span>
        </div>
      </div>

      {/* Card body: name, description, price, and CTA */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {destination.name}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
          {destination.description}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-xs text-gray-500">Starting from</span>
            <p className="text-lg font-bold text-emerald-600">
              {formattedPrice}
            </p>
          </div>
          <Link
            href="/contact"
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
          >
            Enquire
          </Link>
        </div>
      </div>
    </div>
  );
}
