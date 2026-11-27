import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Our work', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        aria-label="Main navigation"
        className="sticky top-0 z-50 h-20 border-b border-black/10 bg-white text-brand-dark shadow-md"
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-16 xl:px-24">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center"
            aria-label="Conveyor Track home"
          >
            <img
              src="/Conveyor_Track_logo_design.png"
              alt="Conveyor Track"
              className="h-12 w-auto object-contain"
            />
          </button>

          <div className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center leading-none lg:hidden">
            <span className="text-sm font-bold uppercase">Level 1</span>
            <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-brand-gray">BBBEE</span>
          </div>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-xs font-bold uppercase tracking-[0.13em] opacity-85 transition-opacity hover:opacity-100"
              >
                {link.label}
              </button>
            ))}
            <a
              href="tel:+27649865970"
              className="ml-1 inline-flex items-center gap-2 bg-brand-orange px-4 py-3 text-xs font-bold uppercase tracking-wide text-brand-dark transition-colors hover:bg-brand-dark hover:text-white"
            >
              <Phone className="h-4 w-4" />
              Call our team
            </a>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={`fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-brand-dark text-white transition-all duration-300 lg:hidden ${
          isMobileMenuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">Explore Conveyor Track</p>
          <div className="divide-y divide-white/15 border-y border-white/15">
            {navLinks.map((link, index) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                tabIndex={isMobileMenuOpen ? 0 : -1}
                className="flex w-full items-center justify-between py-4 text-left font-condensed text-3xl font-bold uppercase"
              >
                <span>{link.label}</span>
                <span className="text-sm font-normal text-white/40">0{index + 1}</span>
              </button>
            ))}
          </div>
          <a
            href="tel:+27649865970"
            tabIndex={isMobileMenuOpen ? 0 : -1}
            className="mt-7 flex min-h-14 items-center justify-center gap-3 bg-brand-orange px-6 font-bold uppercase tracking-wide text-brand-dark"
          >
            <Phone className="h-4 w-4" />
            Call 064 986 5970
          </a>
        </div>
      </div>
    </>
  );
}
