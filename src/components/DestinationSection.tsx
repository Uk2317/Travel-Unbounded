/**
 * DestinationSection.tsx
 *
 * Section wrapper that renders a heading, optional subtitle, and a
 * responsive grid of DestinationCard components.
 *
 * Accepts an array of Destination objects and handles the responsive
 * layout (1 col mobile → 2 cols tablet → 3–4 cols desktop).
 */
import { Destination } from "@/data/destinations";
import DestinationCard from "./DestinationCard";

interface DestinationSectionProps {
  title: string;
  subtitle?: string;
  destinations: Destination[];
}

export default function DestinationSection({
  title,
  subtitle,
  destinations,
}: DestinationSectionProps) {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {title}
          </h2>
          {subtitle && (
            <p className="text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
          )}
        </div>

        {/* Responsive card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
