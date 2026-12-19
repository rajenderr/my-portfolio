
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Approach", href: "/#approach" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function closeMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080d18]/95 backdrop-blur-xl">
      <nav
        className="container flex min-h-[68px] items-center justify-between gap-4"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          onClick={closeMenu}
          className="shrink-0 text-lg font-bold tracking-tight text-white sm:text-xl"
        >
          Portfolio<span className="text-cyan-400">.</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="whitespace-nowrap text-xs font-medium text-slate-300 transition-colors hover:text-cyan-400 xl:text-sm"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Tablet and mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-400 lg:hidden"
          aria-label={
            mobileMenuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Tablet and mobile navigation */}
      <div
        id="mobile-navigation"
        hidden={!mobileMenuOpen}
        className="border-t border-white/10 bg-[#080d18] px-4 py-4 shadow-xl lg:hidden"
      >
        <div className="container grid gap-1 sm:grid-cols-2">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              className="rounded-lg px-3 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-cyan-400"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
