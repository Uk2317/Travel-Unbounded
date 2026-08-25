import type { Metadata } from "next";
import { ShieldCheckIcon, CompassIcon, RouteIcon, HeadphonesIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Travel Unbounded — India's most trusted experiential travel experts. Headquartered in Bangalore with offices in Kerala and Nairobi.",
};

const offices = [
  {
    city: "Bengaluru",
    label: "Headquarters",
    flag: "🇮🇳",
    address: "541, 7th Main Rd, HAL 2nd Stage",
    area: "Indiranagar, Bengaluru – 560008",
    country: "India",
  },
  {
    city: "Kochi",
    label: "Kerala Office",
    flag: "🇮🇳",
    address: "LR Towers, S Janatha Road",
    area: "Palavivatton, Kochi – 682025",
    country: "India",
  },
  {
    city: "Nairobi",
    label: "Kenya Office",
    flag: "🇰🇪",
    address: "Westpark Towers, Muthithi Road",
    area: "Nairobi, P.O. Box 6950",
    postal: "Postal Code 00100",
    country: "Kenya",
  },
];

const whyChooseUs = [
  {
    icon: <ShieldCheckIcon className="w-8 h-8" />,
    title: "Personally-Vetted Experiences",
    description:
      "Every destination, resort, and activity we recommend has been personally experienced by our team. No catalogue — just real stories.",
  },
  {
    icon: <CompassIcon className="w-8 h-8" />,
    title: "Local Expert Guides",
    description:
      "Our on-ground guides bring deep cultural knowledge and insider access that transforms ordinary trips into extraordinary ones.",
  },
  {
    icon: <RouteIcon className="w-8 h-8" />,
    title: "Custom Itineraries",
    description:
      "No cookie-cutter packages. We build each journey around your interests, pace, and travel style — from luxury to adventure.",
  },
  {
    icon: <HeadphonesIcon className="w-8 h-8" />,
    title: "24×7 On-Trip Support",
    description:
      "Travel worry-free. Our support team is available round the clock across time zones — before, during, and after your trip.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-emerald-900 to-teal-800 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Travel Unbounded</h1>
          <p className="text-lg text-emerald-100">
            India&apos;s Most Trusted Experiential Travel Experts
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <div className="prose prose-lg text-gray-700 space-y-4">
            <p>
              Travel Unbounded was born from a simple belief — that the best
              journeys aren&apos;t sold from a catalogue. They&apos;re built
              around the people taking them.
            </p>
            <p>
              Headquartered in Bangalore with offices in Kerala and Nairobi, we
              design trips that blend comfort, culture, and raw nature. Every
              destination, resort, and activity we recommend has been personally
              experienced by our team.
            </p>
            <p>
              From spotting the Big Five at dawn in the Masai Mara to cruising
              Ha Long Bay at sunset — we go where real stories are written, and
              we bring you along.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Why Choose Us
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              What sets Travel Unbounded apart from the rest
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md active:shadow-sm active:scale-[0.99] transition-all duration-200 [-webkit-tap-highlight-color:transparent]"
              >
                <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Our Offices
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Reach us at any of our locations around the world
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offices.map((office) => (
              <div
                key={office.city}
                className="border border-gray-200 rounded-xl p-6 hover:border-emerald-300 active:border-emerald-400 active:scale-[0.99] transition-all duration-200 [-webkit-tap-highlight-color:transparent]"
              >
                <div className="text-4xl mb-3">{office.flag}</div>
                <h3 className="text-xl font-bold text-gray-900">
                  {office.city}
                </h3>
                <p className="text-sm text-emerald-600 font-medium mb-3">
                  {office.label}
                </p>
                <address className="not-italic text-gray-600 text-sm leading-relaxed">
                  {office.address}
                  <br />
                  {office.area}
                  <br />
                  {"postal" in office && (
                    <>
                      {(office as typeof office & { postal: string }).postal}
                      <br />
                    </>
                  )}
                  {office.country}
                </address>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
