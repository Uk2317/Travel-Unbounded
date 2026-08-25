import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <svg className="w-7 h-7 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span className="text-xl font-bold text-white">
                Travel Unbounded
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              India&apos;s Most Trusted Experiential Travel Experts. We design
              trips that blend comfort, culture, and raw nature.
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer navigation">
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  Plan Your Trip
                </Link>
              </li>
            </ul>
          </nav>

          {/* Offices */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Offices</h3>
            <address className="not-italic space-y-2 text-sm">
              <p>🇮🇳 Bengaluru (HQ)</p>
              <p>🇮🇳 Kochi, Kerala</p>
              <p>🇰🇪 Nairobi, Kenya</p>
            </address>
          </div>
        </div>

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
