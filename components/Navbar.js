'use client';

import Link from 'next/link';
import { useState } from 'react';
import ReusableButton from './ReusableButton';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Movies' },
    { href: '/search', label: 'Search' },
    { href: '/my-bookings', label: 'My Bookings' },
    { href: '/admin', label: 'Admin' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-accent text-2xl">🎬</span>
          <span className="font-heading text-2xl text-text-primary tracking-widest">
            CINE<span className="text-accent">BOOK</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-text-secondary hover:text-text-primary font-body text-sm font-medium transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/login">
            <ReusableButton variant="secondary" size="sm">
              Log In
            </ReusableButton>
          </Link>
          <Link href="/register">
            <ReusableButton variant="primary" size="sm">
              Sign Up
            </ReusableButton>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-text-secondary hover:text-text-primary p-2 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-surface border-t border-white/5 px-4 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-text-secondary hover:text-text-primary font-body text-sm font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-3 pt-2 border-t border-white/5">
            <Link href="/login" className="flex-1" onClick={() => setMenuOpen(false)}>
              <ReusableButton variant="secondary" size="sm" className="w-full">
                Log In
              </ReusableButton>
            </Link>
            <Link href="/register" className="flex-1" onClick={() => setMenuOpen(false)}>
              <ReusableButton variant="primary" size="sm" className="w-full">
                Sign Up
              </ReusableButton>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
