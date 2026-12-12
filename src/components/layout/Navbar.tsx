import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_IDENTITY } from '../../data/portfolio';
import { useActiveSection } from '../../hooks/useActiveSection';

export function Navbar() {
  const activeSection = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        entered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
      } ${scrolled ? 'glass-nav-scrolled py-3.5' : 'glass-nav-top py-5'}`}
    >
      <nav
        aria-label="Primary Navigation"
        className="editorial-container flex items-center justify-between gap-6"
      >
        {/* Minimal Personal Identity */}
        <a
          href="#home"
          className="group inline-flex items-baseline gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral"
        >
          <span className="font-display text-xl sm:text-2xl tracking-[0.1em] text-cream transition-colors group-hover:text-peach">
            {PORTFOLIO_IDENTITY.brandName}
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-1.5 w-1.5 rounded-full bg-coral"
          />
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-xs font-semibold tracking-[0.22em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral ${
                    isActive
                      ? 'text-coral'
                      : 'text-cream/75 hover:text-cream'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-1 h-[1.5px] bg-coral transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="glass-button inline-flex md:hidden h-10 w-10 items-center justify-center text-cream"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        hidden={!mobileOpen}
        className="glass-surface md:hidden border-x-0 border-b-0"
      >
        <ul className="editorial-container flex flex-col gap-1 py-5 list-none m-0">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between py-3.5 text-sm font-semibold tracking-[0.22em] uppercase border-b border-white/10 ${
                    isActive ? 'text-coral' : 'text-cream/85'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-condensed text-xs text-peach/70">
                    {isActive ? 'ACTIVE' : 'GO'}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
