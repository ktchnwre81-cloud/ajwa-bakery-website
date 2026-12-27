import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { CAFE_INFO } from '../data/bakeryData';

interface NavbarProps {
  cartCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#sourdough', label: 'Sourdough' },
  { href: '#gatherings', label: 'Gatherings' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit' },
];

export function Navbar({ cartCount, onOpenBag }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E2DA] bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand logo image */}
        <a
          href="#top"
          aria-label="Ajwa Bakery Taman Melawati home"
          className="inline-flex shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183D2A]"
        >
          <img
            src={CAFE_INFO.logo}
            alt="Ajwa Bakery Taman Melawati"
            referrerPolicy="no-referrer"
            className="h-14 w-14 rounded-full object-cover transition-transform duration-150 hover:scale-[1.03]"
          />
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#585B52] transition-colors duration-150 hover:text-[#183D2A] hover:underline hover:decoration-[#B87D14] hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183D2A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#183D2A] px-4 text-sm font-medium text-[#FAF9F6] transition-colors duration-150 hover:bg-[#112D1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D2A] cursor-pointer"
            aria-label={`Open order bag (${cartCount} items)`}
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
            <span>Order Bag</span>
            {cartCount > 0 && (
              <span className="tabular-nums text-xs font-semibold text-[#F7EEDC]">
                ({cartCount})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1A1B18] transition-colors hover:bg-[#F2F1EC] md:hidden cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E4E2DA] bg-[#FAF9F6] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#E4E2DA]/70">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center text-sm font-medium text-[#1A1B18] transition-colors hover:text-[#183D2A]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
