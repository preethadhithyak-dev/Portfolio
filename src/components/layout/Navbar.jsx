import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/videos', label: 'Videos' },
  { to: '/posters', label: 'Posters' },
  { to: '/wallpapers', label: 'Wallpapers' },
  { to: '/motion-graphics', label: 'Motion Graphics' },
  { to: '/studio', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

function DeviserLogo() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="text-silver-50 transition-transform duration-500 group-hover:scale-105"
    >
      <rect
        x="2"
        y="4"
        width="20"
        height="16"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M8 8.5L16 12L8 15.5V8.5Z"
        stroke="#8FB3D9"
        strokeWidth="1.25"
        strokeLinejoin="miter"
      />
      <line x1="2" y1="7" x2="5" y2="7" stroke="currentColor" strokeWidth="1" />
      <line x1="19" y1="17" x2="22" y2="17" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-void-950/95 border-b hairline-border'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10 transition-all duration-500 ${
          scrolled ? 'h-16' : 'h-20'
        }`}
      >
        {/* Custom Logo */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-titanium-400"
        >
          <DeviserLogo />
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-[0.22em] text-silver-50 uppercase leading-none">
              Deviser Visuals
            </span>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.26em] text-silver-600 leading-none">
              Post &amp; Motion
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.to === '/'
                ? pathname === '/'
                : pathname.startsWith(link.to);

            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={`relative py-1.5 text-[10px] font-mono uppercase tracking-[0.2em] transition-colors ${
                  isActive
                    ? 'text-silver-50'
                    : 'text-silver-400 hover:text-silver-100'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1px] bg-titanium-400"
                  />
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Right Action */}
        <div className="hidden xl:flex items-center gap-4">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-silver-600">
            <span className="h-1.5 w-1.5 rounded-full bg-tally-500" />
            Q1 Booking
          </span>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 border border-silver-100/20 bg-void-900 px-4 py-2 text-[10px] font-mono uppercase tracking-[0.2em] text-silver-100 transition hover:border-titanium-400 hover:text-titanium-300"
          >
            Inquire
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile / Tablet Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="xl:hidden p-2 text-silver-200 hover:text-titanium-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-titanium-400"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Premium Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden overflow-hidden border-b hairline-border bg-void-950"
          >
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {NAV_LINKS.map((link, idx) => {
                  const isActive =
                    link.to === '/'
                      ? pathname === '/'
                      : pathname.startsWith(link.to);

                  return (
                    <motion.div
                      key={link.to}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03, duration: 0.25 }}
                    >
                      <NavLink
                        to={link.to}
                        className={`flex items-center justify-between border-b hairline-border py-3 font-display text-lg font-medium tracking-tight transition-colors ${
                          isActive
                            ? 'text-titanium-300'
                            : 'text-silver-200 hover:text-silver-50'
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="font-mono text-[10px] text-silver-600">
                          0{idx + 1}
                        </span>
                      </NavLink>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
