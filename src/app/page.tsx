import Link from "next/link";
import { indiaDestinations, internationalDestinations } from "@/data/destinations";
import DestinationSection from "@/components/DestinationSection";
import { ArrowRightIcon, MapIcon, UsersIcon, BuildingIcon, ClockIcon } from "@/components/icons";

export default function HomePage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <span className="inline-block bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-white/20">
              India&apos;s Most Trusted Travel Experts
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Journeys Built Around{" "}
              <span className="text-emerald-300">People, Culture</span> &{" "}
              <span className="text-teal-300">Unforgettable Experiences</span>
            </h1>
            <p className="text-lg md:text-xl text-emerald-100 mb-8 leading-relaxed max-w-2xl">
              From spotting the Big Five at dawn in the Masai Mara to cruising
              Ha Long Bay at sunset — we go where real stories are written, and
              we bring you along.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-emerald-800 px-8 py-3.5 rounded-lg font-semibold hover:bg-emerald-50 active:bg-emerald-100 active:scale-95 transition-all duration-150 text-lg [-webkit-tap-highlight-color:transparent]"
              >
                Plan Your Trip
                <ArrowRightIcon className="w-5 h-5" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center border-2 border-white/30 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-white/10 active:bg-white/20 active:scale-95 transition-all duration-150 text-lg [-webkit-tap-highlight-color:transparent]"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: <MapIcon className="w-7 h-7" />, value: "10+", label: "Destinations" },
              { icon: <UsersIcon className="w-7 h-7" />, value: "5000+", label: "Happy Travellers" },
              { icon: <BuildingIcon className="w-7 h-7" />, value: "3", label: "Global Offices" },
              { icon: <ClockIcon className="w-7 h-7" />, value: "24/7", label: "Support" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <div className="text-emerald-600 mb-2">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold text-emerald-600">{stat.value}</div>
                <div className="text-gray-600 mt-1 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-gray-50">
        <DestinationSection
          title="Explore India"
          subtitle="From the backwaters of Kerala to the peaks of Ladakh — discover the incredible diversity of India."
          destinations={indiaDestinations}
        />
      </div>

      <div className="bg-white">
        <DestinationSection
          title="International Adventures"
          subtitle="Cross borders and horizons. Hand-crafted experiences across Africa, Asia, and beyond."
          destinations={internationalDestinations}
        />
      </div>

      <section className="bg-emerald-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
            Tell us about your dream trip and our travel experts will craft the
            perfect itinerary for you.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white text-emerald-700 px-8 py-3.5 rounded-lg font-semibold hover:bg-emerald-50 active:bg-emerald-100 active:scale-95 transition-all duration-150 text-lg [-webkit-tap-highlight-color:transparent]"
          >
            Get Started Today
            <ArrowRightIcon className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
