"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/platform", label: "Platform" },
  { href: "/public-health", label: "Public Health" },
  { href: "/about", label: "Company" },
];

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu automatically if the viewport grows past mobile width
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="fixed top-0 w-full z-50 transition-colors duration-300 bg-brand-charcoalDark/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <img
            src="/adams-health-cares-logo-reversed.svg"
            alt="Adams Health Cares"
            className="h-11 md:h-12 w-auto object-contain transition-transform duration-300 hover:scale-[1.03]"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-[14.5px] font-medium text-white/80">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-white transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-brand-emeraldLight after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/demo"
          className="hidden md:inline-block px-5 py-2.5 bg-brand-emerald text-white text-sm font-semibold rounded-md hover:bg-brand-emeraldLight transition-colors duration-200"
        >
          Book a demo
        </Link>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden text-white p-2 focus:outline-none"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu panel */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 pb-6 pt-2">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-white/80 hover:text-white text-[15px] font-medium border-b border-white/10 last:border-b-0"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/demo"
            onClick={() => setMenuOpen(false)}
            className="mt-4 text-center px-5 py-3 bg-brand-emerald text-white text-sm font-semibold rounded-md hover:bg-brand-emeraldLight transition-colors"
          >
            Book a demo
          </Link>
        </nav>
      </div>
    </header>
  );
}