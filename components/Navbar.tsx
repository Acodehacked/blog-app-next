'use client';

import Link from 'next/link';
import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Trends', href: '#' },
  { label: 'Fashion', href: '#' },
  { label: 'Resources', href: '#' },
  { label: 'Abouts', href: '#' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 sm:px-8 py-4">
        <Link href="/" className="text-2xl font-black italic text-gray-900 tracking-tight">
          Blog App
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden sm:block px-5 py-2 bg-gray-900 text-white text-sm rounded-full hover:bg-gray-700 transition-colors cursor-pointer">
            Sign in
          </button>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-5 bg-gray-900 transition-transform duration-200 ${open ? 'rotate-45 translate-y-2' : ''}`}
            />
            <span
              className={`block h-0.5 w-5 bg-gray-900 transition-opacity duration-200 ${open ? 'opacity-0' : ''}`}
            />
            <span
              className={`block h-0.5 w-5 bg-gray-900 transition-transform duration-200 ${open ? '-rotate-45 -translate-y-2' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden border-t border-gray-100 px-4 py-4 flex flex-col gap-4 bg-white">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              {label}
            </Link>
          ))}
          <button className="mt-1 w-full py-2.5 bg-gray-900 text-white text-sm rounded-full hover:bg-gray-700 transition-colors cursor-pointer">
            Sign in
          </button>
        </div>
      )}
    </nav>
  );
}
