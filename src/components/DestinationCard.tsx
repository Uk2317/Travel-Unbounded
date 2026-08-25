import Image from "next/image";
import Link from "next/link";
import { Destination } from "@/data/destinations";
import { ArrowRightIcon } from "./icons";

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(destination.price);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl active:shadow-lg transition-all duration-200 flex flex-col group [-webkit-tap-highlight-color:transparent]">
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm font-semibold text-emerald-700">
            {destination.country}
          </span>
        </div>
      </div>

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
            className="inline-flex items-center gap-1.5 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 active:bg-emerald-800 active:scale-95 transition-all duration-150 [-webkit-tap-highlight-color:transparent]"
          >
            Enquire
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
