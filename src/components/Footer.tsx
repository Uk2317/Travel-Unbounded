/**
 * Footer.tsx
 *
 * Site-wide footer with three columns:
 * 1. Company tagline and short description
 * 2. Quick navigation links
 * 3. Global office locations
 *
 * Rendered as a server component (no "use client") since it has no
 * interactive state.
 */
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Company info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl" aria-hidden="true">🌍</span>
              <span className="text-xl font-bold text-white">
                Travel Unbounded
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              India&apos;s Most Trusted Experiential Travel Experts. We design
              trips that blend comfort, culture, and raw nature.
            </p>
          </div>

          {/* Column 2: Quick links */}
          <nav aria-label="Footer navigation">
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:text-emerald-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm hover:text-emerald-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm hover:text-emerald-400 transition-colors">
                  Plan Your Trip
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column 3: Office locations */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Offices</h3>
            <address className="not-italic space-y-2 text-sm">
              <p>🇮🇳 Bengaluru (HQ)</p>
              <p>🇮🇳 Kochi, Kerala</p>
              <p>🇰🇪 Nairobi, Kenya</p>
            </address>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>
            &copy; {new Date().getFullYear()} Travel Unbounded. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
