import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { servicesData } from '@/data/services';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services', hasDropdown: true },
  { label: 'Industries', to: '/industries' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#06070A]/82 py-3 backdrop-blur-xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.75)]'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label="NORAM DIGITAL SOLUTIONS Home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-[#0C0E14] transition-colors duration-300 group-hover:border-[#4F8CFF]/50">
              <svg width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path
                  d="M18 46V18L34 38V18"
                  stroke="#F4F6FA"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M34 18L46 32L34 46"
                  stroke="#4F8CFF"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="46" cy="18" r="3.5" fill="#78E2D0" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-[0.18em] text-[#F4F6FA] sm:text-[15px]">
                NORAM
              </span>
              <span className="mt-0.5 font-mono text-[9px] tracking-[0.22em] text-[#646D82]">
                DIGITAL SOLUTIONS
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((item) => {
              const active = isActive(item.to);
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      to={item.to}
                      onFocus={() => setServicesOpen(true)}
                      aria-expanded={servicesOpen}
                      className={`relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                        active ? 'text-white' : 'text-[#9AA3B5] hover:text-white'
                      }`}
                    >
                      {active && !prefersReducedMotion && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06]"
                        />
                      )}
                      {active && prefersReducedMotion && (
                        <span className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06]" />
                      )}
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180 text-[#78A9FF]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </Link>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full pt-3 -translate-x-1/2"
                        >
                          <div className="w-[560px] rounded-2xl border border-white/10 bg-[#0B0D13]/95 p-3 backdrop-blur-2xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]">
                            <div className="grid grid-cols-2 gap-1.5">
                              {servicesData.map((srv) => (
                                <Link
                                  key={srv.slug}
                                  to={srv.path}
                                  className="group rounded-xl p-3 transition-colors hover:bg-white/[0.05]"
                                >
                                  <div className="flex items-center gap-2">
                                    <span className="font-mono text-[10px] text-[#4F8CFF]">
                                      {srv.number}
                                    </span>
                                    <span className="text-sm font-medium text-[#F4F6FA] group-hover:text-white">
                                      {srv.shortTitle}
                                    </span>
                                  </div>
                                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#646D82] group-hover:text-[#9AA3B5]">
                                    {srv.tagline}
                                  </p>
                                </Link>
                              ))}
                            </div>
                            <div className="mt-2 flex items-center justify-between border-t border-white/[0.07] px-3 pt-2.5 text-xs text-[#9AA3B5]">
                              <span>Explore our complete engineering & design practice</span>
                              <Link
                                to="/services"
                                className="font-medium text-[#78A9FF] hover:text-white"
                              >
                                All Services →
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    active ? 'text-white' : 'text-[#9AA3B5] hover:text-white'
                  }`}
                >
                  {active && !prefersReducedMotion && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06]"
                    />
                  )}
                  {active && prefersReducedMotion && (
                    <span className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06]" />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <MagneticButton to="/contact" variant="primary" size="sm">
                Let&apos;s Work Together
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#0C0E14] text-[#F4F6FA] transition-colors hover:border-white/25 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col bg-[#06070A]/98 px-6 pb-10 pt-24 backdrop-blur-2xl lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile navigation links" className="flex flex-col gap-2">
              {navLinks.map((item, idx) => {
                const active = isActive(item.to);
                return (
                  <motion.div
                    key={item.to}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.3 }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3.5 font-display text-lg font-medium transition-colors ${
                        active
                          ? 'border-[#4F8CFF]/40 bg-[#4F8CFF]/10 text-white'
                          : 'border-white/[0.06] bg-white/[0.02] text-[#CBD5E1] hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#646D82]">0{idx + 1}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-6 border-t border-white/[0.08] pt-6">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#646D82]">
                Service Disciplines
              </p>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {servicesData.map((srv) => (
                  <Link
                    key={srv.slug}
                    to={srv.path}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#9AA3B5] hover:bg-white/[0.04] hover:text-white"
                  >
                    <span className="font-mono text-[11px] text-[#4F8CFF]">{srv.number}</span>
                    <span>{srv.shortTitle}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <MagneticButton
                to="/contact"
                variant="primary"
                size="lg"
                className="w-full justify-center"
                onClick={() => setMobileOpen(false)}
              >
                Let&apos;s Work Together
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
