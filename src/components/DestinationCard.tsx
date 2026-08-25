"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Destination } from "@/data/destinations";
import { ArrowRightIcon } from "./icons";

interface DestinationCardProps {
  destination: Destination;
  index?: number;
}

export default function DestinationCard({ destination, index = 0 }: DestinationCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(destination.price);

  return (
    <div
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl active:shadow-lg transition-all duration-300 flex flex-col group [-webkit-tap-highlight-color:transparent] hover:-translate-y-1 active:translate-y-0 reveal-hidden"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="relative h-56 w-full overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 skeleton" />
        )}
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className={`object-cover transition-all duration-700 group-hover:scale-110 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onLoad={() => setImageLoaded(true)}
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTVlN2ViIi8+PC9zdmc+"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm font-semibold text-emerald-700">
            {destination.country}
          </span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors duration-200">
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
            className="inline-flex items-center gap-1.5 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 active:bg-emerald-800 active:scale-95 transition-all duration-150 [-webkit-tap-highlight-color:transparent] group/btn"
          >
            Enquire
            <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
