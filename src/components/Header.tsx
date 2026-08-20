"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "#path", label: "Pro Path" },
  { href: "#improve", label: "Improve" },
  { href: "#training", label: "Training" },
  { href: "#nutrition", label: "Nutrition" },
  { href: "#sleep", label: "Sleep" },
  { href: "#checklist", label: "Checklist" }
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-pitch-dark/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">⚽</span>
          <span className="font-display text-2xl tracking-wider text-gold">PRO PATH</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/70 transition hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#checklist"
          className="hidden rounded-full bg-gold px-5 py-2 text-sm font-bold text-pitch-dark transition hover:bg-gold/90 md:block"
        >
          Start Today
        </a>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-pitch-dark px-4 py-4 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-white/70 transition hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#checklist"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-gold px-5 py-3 text-center font-bold text-pitch-dark"
          >
            Start Today
          </a>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-pitch-dark py-10">
      <div className="mx-auto max-w-6xl px-4 text-center md:px-8">
        <p className="font-display text-2xl tracking-wider text-gold">PRO PATH</p>
        <p className="mt-2 text-sm text-white/50">
          Your guide to becoming a professional soccer player. Train smart. Eat well. Sleep deep.
        </p>
        <p className="mt-6 text-xs text-white/30">
          © {new Date().getFullYear()} Pro Path Soccer Guide. Built for aspiring champions.
        </p>
      </div>
    </footer>
  );
}
