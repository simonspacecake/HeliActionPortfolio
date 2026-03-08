"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems } from "@/lib/nav";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1C1C1E] text-white">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M16 4L28 26H4L16 4Z" fill="#C8102E"/>
            <path d="M10 26 Q16 14 22 26" stroke="white" strokeWidth="1.5" fill="none"/>
          </svg>
          <span className="font-black text-lg tracking-tight">
            SUMMIT <span className="text-[#C8102E]">CHARTER</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() => setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <Link
                href={item.href}
                className="px-4 py-5 text-sm font-semibold tracking-wide uppercase hover:text-[#C8102E] transition-colors flex items-center gap-1"
              >
                {item.label}
                {item.children && item.children.length > 1 && (
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="currentColor">
                    <path d="M0 0l5 6 5-6H0z"/>
                  </svg>
                )}
              </Link>

              {/* Dropdown */}
              {item.children && item.children.length > 1 && openMenu === item.label && (
                <div className="absolute top-full left-0 bg-white text-[#1C1C1E] shadow-xl min-w-[220px] py-2">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-5 py-3 text-sm font-medium hover:bg-[#F5F5F0] hover:text-[#C8102E] transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/experience/scenic-tours"
            className="hidden lg:inline-flex bg-[#C8102E] text-white text-sm font-bold px-5 py-2.5 hover:bg-red-700 transition-colors uppercase tracking-wide"
          >
            Book Now
          </Link>
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              {mobileOpen ? (
                <path d="M6 6l12 12M6 18L18 6"/>
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18"/>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1C1C1E] border-t border-white/10">
          {navItems.map((item) => (
            <div key={item.href}>
              <Link
                href={item.href}
                className="block px-6 py-3 font-semibold uppercase text-sm tracking-wide hover:text-[#C8102E]"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
              {item.children && item.children.length > 1 && (
                <div className="bg-black/20">
                  {item.children.slice(1).map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-10 py-2.5 text-sm text-white/70 hover:text-[#C8102E]"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
