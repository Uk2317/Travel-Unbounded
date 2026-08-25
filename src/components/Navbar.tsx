"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { GlobeIcon, MenuIcon, XIcon } from "./icons";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            href="/"
            className="flex items-center space-x-2 group [-webkit-tap-highlight-color:transparent]"
          >
            <GlobeIcon className="w-8 h-8 text-emerald-600 transition-transform duration-200 group-active:scale-90" />
            <span className="text-xl font-bold text-emerald-700">
              Travel Unbounded
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-all duration-200 pb-1 [-webkit-tap-highlight-color:transparent] active:scale-95 ${
                  isActive(link.href)
                    ? "text-emerald-600 border-b-2 border-emerald-600"
                    : "text-gray-700 hover:text-emerald-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-emerald-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 active:bg-emerald-800 active:scale-95 transition-all duration-150 [-webkit-tap-highlight-color:transparent]"
            >
              Plan Your Trip
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 active:bg-gray-200 active:scale-90 transition-all duration-150 [-webkit-tap-highlight-color:transparent]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t animate-slide-down">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-3 py-2.5 rounded-md text-base font-medium transition-all duration-150 active:scale-[0.98] active:bg-emerald-100 [-webkit-tap-highlight-color:transparent] ${
                  isActive(link.href)
                    ? "text-emerald-600 bg-emerald-50"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="block bg-emerald-600 text-white px-4 py-3 rounded-lg text-center font-medium hover:bg-emerald-700 active:bg-emerald-800 active:scale-[0.98] transition-all duration-150 mt-2 [-webkit-tap-highlight-color:transparent]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Plan Your Trip
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
