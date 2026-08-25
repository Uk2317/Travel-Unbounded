"use client";

import { Destination } from "@/data/destinations";
import DestinationCard from "./DestinationCard";
import { useScrollReveal } from "@/lib/hooks";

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
  const { ref, isVisible } = useScrollReveal(0.05);

  return (
    <section className="py-16" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {title}
          </h2>
          {subtitle && (
            <p className="text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {destinations.map((destination, i) => (
            <div
              key={destination.id}
              className={`transition-all duration-500 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <DestinationCard destination={destination} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
