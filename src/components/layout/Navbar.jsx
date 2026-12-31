import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { to: '/work', label: 'Work' },
  { to: '/studio', label: 'Studio' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-void-950/95 border-b hairline-border'
          : 'bg-void-950/60 border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-titanium-400"
        >
          <span className="relative flex h-2 w-2">
            <span className="relative inline-flex rounded-full h-2 w-2 bg-tally-500" />
          </span>
          <span className="font-display text-base font-bold tracking-[0.22em] text-silver-50 uppercase">
            Deviser Visuals
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-[11px] font-mono uppercase tracking-[0.22em] transition-colors ${
                  isActive
                    ? 'text-titanium-300'
                    : 'text-silver-400 hover:text-silver-50'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-5">
          <span className="hidden lg:inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-silver-600">
            LA / LDN — Q1 BOOKING
          </span>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 border border-silver-100/20 bg-void-850 px-4 py-2 text-[11px] font-mono uppercase tracking-[0.18em] text-silver-100 transition hover:border-titanium-400 hover:text-titanium-300"
          >
            Start a Brief
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden p-2 text-silver-200 hover:text-titanium-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-titanium-400"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden border-b hairline-border bg-void-950 px-6 pb-8 pt-4"
          >
            <div className="flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `font-display text-2xl font-semibold tracking-tight ${
                      isActive ? 'text-titanium-300' : 'text-silver-100'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="mt-2 inline-flex w-fit items-center gap-2 bg-silver-50 px-5 py-2.5 text-xs font-mono font-medium uppercase tracking-[0.18em] text-void-950"
              >
                Start a Brief
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
