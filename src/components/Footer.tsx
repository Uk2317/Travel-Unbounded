import Link from "next/link";
import { GlobeIcon, MapPinIcon, PhoneIcon, MailIcon } from "./icons";

const offices = [
  {
    city: "Bengaluru",
    label: "Headquarters",
    address: "541, 7th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru – 560008, India",
  },
  {
    city: "Kochi",
    label: "Kerala Office",
    address: "LR Towers, S Janatha Road, Palavivatton, Kochi – 682025, India",
  },
  {
    city: "Nairobi",
    label: "Kenya Office",
    address: "Westpark Towers, Muthithi Road, Nairobi, P.O. Box 6950, Kenya",
  },
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Plan Your Trip" },
];

const destinations = [
  "Kerala", "Ladakh", "Goa", "Kenya", "Vietnam", "Iceland",
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <GlobeIcon className="w-8 h-8 text-emerald-400" />
              <span className="text-lg font-bold text-white">Travel Unbounded</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              India&apos;s Most Trusted Experiential Travel Experts.
              We design trips that blend comfort, culture, and raw nature.
            </p>
            <div className="space-y-2.5">
              <a href="tel:+918012345678" className="flex items-center gap-2.5 text-sm hover:text-emerald-400 transition-colors [-webkit-tap-highlight-color:transparent]">
                <PhoneIcon className="w-4 h-4 text-emerald-500" />
                +91 80 1234 5678
              </a>
              <a href="mailto:hello@travelunbounded.com" className="flex items-center gap-2.5 text-sm hover:text-emerald-400 transition-colors [-webkit-tap-highlight-color:transparent]">
                <MailIcon className="w-4 h-4 text-emerald-500" />
                hello@travelunbounded.com
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-emerald-400 active:text-emerald-300 transition-colors [-webkit-tap-highlight-color:transparent]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Destinations</h3>
            <ul className="space-y-3">
              {destinations.map((dest) => (
                <li key={dest}>
                  <Link
                    href="/contact"
                    className="text-sm hover:text-emerald-400 active:text-emerald-300 transition-colors [-webkit-tap-highlight-color:transparent]"
                  >
                    {dest}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Our Offices</h3>
            <ul className="space-y-4">
              {offices.map((office) => (
                <li key={office.city}>
                  <div className="flex items-start gap-2">
                    <MapPinIcon className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white text-sm font-medium">{office.city} <span className="text-emerald-500 text-xs font-normal">({office.label})</span></p>
                      <p className="text-xs leading-relaxed mt-0.5">{office.address}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            &copy; 2026 Travel Unbounded. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Designed with care for experiential travel.
          </p>
        </div>

      </div>
    </footer>
  );
}
