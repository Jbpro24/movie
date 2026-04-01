"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Red theme color
  const accent = "border-red-600 text-red-600";

  const linkClass = (path: string) =>
    `px-3 py-2 text-sm font-medium transition ${
      pathname === path
        ? `${accent} font-semibold border-b-2`
        : "text-gray-600 hover:text-red-600"
    }`;

  return (
    <header className="w-full border-b bg-white">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-tight text-red-600">
          MovieRate
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className={linkClass("/")}>Home</Link>
          <Link href="/random" className={linkClass("/random")}>Random</Link>
          <Link href="/lists" className={linkClass("/lists")}>Lists</Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setOpen(true)}
        >
          <span className="w-6 h-[2px] bg-red-600"></span>
          <span className="w-6 h-[2px] bg-red-600"></span>
          <span className="w-6 h-[2px] bg-red-600"></span>
        </button>
      </nav>

      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Slide-In Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4">
          <button onClick={() => setOpen(false)} className="text-2xl font-bold text-red-600">
            ×
          </button>
        </div>

        <nav className="flex flex-col gap-4 px-6">
          <Link href="/" onClick={() => setOpen(false)} className="text-lg text-red-600">
            Home
          </Link>
          <Link href="/random" onClick={() => setOpen(false)} className="text-lg text-red-600">
            Random
          </Link>
          <Link href="/lists" onClick={() => setOpen(false)} className="text-lg text-red-600">
            Lists
          </Link>
        </nav>
      </div>
    </header>
  );
}