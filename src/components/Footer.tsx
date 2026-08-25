import Link from "next/link";
import { GlobeIcon, MapPinIcon } from "./icons";

const offices = [
  { city: "Bengaluru (HQ)", country: "India" },
  { city: "Kochi, Kerala", country: "India" },
  { city: "Nairobi", country: "Kenya" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2.5 mb-4">
              <GlobeIcon className="w-8 h-8 text-emerald-400 flex-shrink-0" />
              <span className="text-xl font-bold text-white">
                Travel Unbounded
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              India&apos;s Most Trusted Experiential Travel Experts. We design
              trips that blend comfort, culture, and raw nature.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Plan Your Trip" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-emerald-400 active:text-emerald-300 transition-colors [-webkit-tap-highlight-color:transparent]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-white font-semibold mb-4">Our Offices</h3>
            <ul className="space-y-3">
              {offices.map((office) => (
                <li key={office.city} className="flex items-start gap-2.5">
                  <MapPinIcon className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <span className="text-gray-300">{office.city}</span>
                    <span className="text-gray-500"> · {office.country}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p className="text-gray-500">
            &copy; {new Date().getFullYear()} Travel Unbounded. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
