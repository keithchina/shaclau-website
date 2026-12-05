'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Once the page is scrolled, the bar turns solid with a soft shadow.
  // (Height stays fixed at 61px — the Projects filter bar sticks just below it.)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const first = requestAnimationFrame(onScroll); // pages can open already scrolled
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    // Total height stays at 61px (60 + 1px border): the Projects page filter bar sticks at top-[61px].
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? 'border-transparent bg-white shadow-[0_6px_24px_-12px_rgba(10,31,71,0.35)]'
          : 'border-line bg-white/90'
      }`}
    >
      <nav className="mx-auto flex h-[60px] max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Shaclau Enterprise Ltd — home">
          <Image
            src="/images/brand/logo.png"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11"
            preload
          />
          <span className="leading-none">
            <span className="font-display block text-[17px] font-extrabold text-blue">SHACLAU</span>
            <span className="mt-0.5 block text-[11px] font-medium tracking-wide text-slate">
              Enterprise Ltd
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-5 text-[15px] font-medium transition-colors ${
                      isActive ? 'text-blue' : 'text-slate hover:text-ink'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-px h-[3px] rounded-t bg-beacon" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/contact"
            className="rounded-md bg-beacon px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-beacon-dark"
          >
            Request a quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex h-10 w-10 items-center justify-center md:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <span
            className={`absolute h-0.5 w-6 bg-ink transition-transform duration-200 ${
              isOpen ? 'rotate-45' : '-translate-y-2'
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-ink transition-opacity duration-200 ${
              isOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-ink transition-transform duration-200 ${
              isOpen ? '-rotate-45' : 'translate-y-2'
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-line transition-[grid-template-rows] duration-300 md:hidden ${
          isOpen ? 'grid-rows-[1fr] border-t' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="min-h-0">
          <ul className="flex flex-col px-6 py-3">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    tabIndex={isOpen ? 0 : -1}
                    onClick={() => setIsOpen(false)}
                    className={`block border-l-[3px] py-3 pl-3 text-base font-medium ${
                      isActive ? 'border-beacon text-blue' : 'border-transparent text-slate'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="px-6 pb-5">
            <Link
              href="/contact"
              tabIndex={isOpen ? 0 : -1}
              onClick={() => setIsOpen(false)}
              className="block rounded-md bg-beacon px-4 py-3 text-center font-semibold text-ink"
            >
              Request a quote
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
