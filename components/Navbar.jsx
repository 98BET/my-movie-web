"use client";
import { useState } from "react";
import Link from "next/link";
import SearchBox from "./SearchBox";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const genres = [
    { name: 'หนังฝรั่ง', slug: 'inter' },
    { name: 'หนังไทย', slug: 'thailand' },
    { name: 'หนังจีน', slug: 'china' },
    { name: 'หนังเกาหลี', slug: 'south-korea' },
    { name: 'หนังญี่ปุ่น', slug: 'japan' },
    { name: 'หนังอินเดีย', slug: 'india' },
    { name: 'หนังอีโรติก', slug: 'erotic' },
    { name: 'ซีรีส์ดัง', slug: 'tvshows' },
  ];

  return (
    <header className="site-header sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo 14kmovie */}
        <Link href="/" className="group flex items-center gap-3 shrink-0">
          <img
            src="/logo-14kmovie.png"
            alt="14kmovie"
            width={943}
            height={210}
            className="h-8 sm:h-10 w-auto transition-transform duration-200 group-hover:scale-105"
          />
        </Link>

        {/* Categories Menu (Desktop) */}
        <nav className="hidden xl:flex items-center gap-3 text-xs font-medium text-gray-300">
          {genres.map((g) => (
            <Link
              key={g.slug}
              href={`/genre/${g.slug}`}
              className="hover:text-[#f0d78c] transition-colors"
            >
              {g.name}
            </Link>
          ))}
        </nav>

        {/* Search Box & ADS Button */}
        <div className="flex items-center gap-3">
          <div className="w-36 sm:w-60">
            <SearchBox />
          </div>

          <Link
            href="/contact"
            className="theme-gold-btn hidden sm:inline-flex px-3 py-2 font-bold text-xs rounded-xl transition-all shrink-0"
          >
            ADS ติดต่อโฆษณา
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-[#f0d78c] focus:outline-none"
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-neutral-950/95 border-b border-neutral-800 px-4 py-4 backdrop-blur-md space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {genres.map((g) => (
              <Link
                key={g.slug}
                href={`/genre/${g.slug}`}
                onClick={() => setIsOpen(false)}
                className="theme-chip px-3 py-2.5 rounded-xl text-xs transition-colors"
              >
                {g.name}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="theme-gold-btn px-3 py-2.5 rounded-xl text-xs font-bold transition-colors col-span-2 text-center"
            >
              ติดต่อโฆษณา (ADS)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}