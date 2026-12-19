import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ChevronDown, Phone, Mail, MapPin } from 'lucide-react';
import { HolidayNotice } from '@/components/HolidayNotice';
import { business, navItems, serviceNavItems, footerColumns } from '@/data/andino';

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-[100dvh] font-inter antialiased">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isHome && !scrolled && !mobileOpen
            ? 'bg-transparent shadow-none'
            : 'bg-[#27355B]/95 shadow-[0_1px_12px_rgba(0,0,0,0.15)]'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-6 h-[60px] md:h-[68px] flex items-center justify-between">
          <Link to="/" className="relative z-10 flex items-center gap-3 shrink-0">
            <img
              src={business.logo}
              alt={business.name}
              className="h-9 md:h-10 w-auto rounded-full transition-opacity duration-300"
            />
            <span className="hidden xl:block font-inter text-[15px] font-medium text-white leading-none tracking-[0.01em] whitespace-nowrap">
              Hieronta &amp; Kehonhuolto Andino
            </span>
          </Link>

          {/* Desktop nav links (centered between logo and actions) */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map((item) =>
              item.label === 'Palvelut' ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    className={`group relative flex items-center gap-1 font-inter text-[13px] font-semibold tracking-[0.02em] transition-colors duration-300 bg-transparent border-none cursor-pointer ${
                      pathname.startsWith('/palvelu') ? 'text-white' : 'text-[#FAFAFA]/85 hover:text-white'
                    }`}
                    onClick={() => setServicesOpen(!servicesOpen)}
                  >
                    Palvelut
                    <ChevronDown size={14} strokeWidth={1.5} className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] bg-[#E95D49] transition-all duration-300 ${
                        pathname.startsWith('/palvelu') ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </button>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 w-[240px] bg-[#2A2A2A] rounded-lg shadow-[0_8px_32px_rgba(0,0,0,0.35)] border border-white/[0.06] py-2 overflow-hidden"
                    >
                      {serviceNavItems.map((service) => (
                        <Link
                          key={service.href}
                          to={service.href}
                          className={`block px-4 py-2.5 rounded-md font-inter text-[13px] transition-colors duration-200 ${
                            pathname === service.href
                              ? 'text-[#E95D49] bg-[#E95D49]/10 font-medium'
                              : 'text-white/80 hover:text-[#F5F0EE] hover:bg-white/[0.04]'
                          }`}
                          onClick={() => setServicesOpen(false)}
                        >
                          {service.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </div>
              ) : item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative font-inter text-[13px] font-semibold tracking-[0.02em] transition-colors duration-300 text-[#FAFAFA]/85 hover:text-white"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-[2px] bg-[#E95D49] transition-all duration-300 w-0 group-hover:w-full" />
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`group relative font-inter text-[13px] font-semibold tracking-[0.02em] transition-colors duration-300 ${
                    pathname === item.href ? 'text-white' : 'text-[#FAFAFA]/85 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-[#E95D49] transition-all duration-300 ${
                      pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              )
            )}
          </div>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-5">
            {/* Phone */}
            <a
              href={business.phoneHref}
              className="hidden xl:inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap font-inter text-[12px] font-medium tracking-[0.08em] text-[#FAFAFA]/80 hover:text-white transition-colors duration-300"
            >
              <Phone size={13} strokeWidth={1.5} />
              {business.phoneDisplay}
            </a>

            {/* CTA Button */}
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full font-inter text-[12px] font-bold tracking-[0.06em] bg-[#E95D49] text-[#FAFAFA] hover:bg-[#D8503D] hover:-translate-y-0.5 transition-all duration-300 shadow-[0_2px_8px_rgba(0,0,0,0.15)] whitespace-nowrap shrink-0"
            >
              Varaa aika
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Sulje valikko' : 'Avaa valikko'}
            className="lg:hidden relative z-10 text-white transition-colors"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden absolute top-full left-0 right-0 bg-[#27355B] border-t border-white/[0.08] px-5 py-6 max-h-[calc(100dvh-60px)] overflow-y-auto"
            >
              {navItems.map((item) =>
                item.label === 'Palvelut' ? (
                  <div key={item.label} className="border-b border-white/[0.06]">
                    <button
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      className={`w-full flex items-center justify-between py-3 font-inter text-[14px] font-semibold tracking-wide bg-transparent border-none cursor-pointer ${
                        pathname.startsWith('/palvelu') ? 'text-[#E95D49]' : 'text-[#FAFAFA]/85'
                      }`}
                    >
                      <span>Palvelut</span>
                      <ChevronDown size={16} strokeWidth={1.5} className={`text-white/50 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileServicesOpen && (
                      <div className="pb-3 pl-3">
                        {serviceNavItems.map((service) => (
                          <Link
                            key={service.href}
                            to={service.href}
                            className="block py-2 font-inter text-[13px] text-[#FAFAFA]/70 hover:text-white transition-colors"
                            onClick={() => setMobileOpen(false)}
                          >
                            {service.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : item.external ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="block font-inter text-[14px] font-semibold tracking-wide py-3 border-b border-white/[0.06] text-[#FAFAFA]/85"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block font-inter text-[14px] font-semibold tracking-wide py-3 border-b border-white/[0.06] ${
                      pathname === item.href ? 'text-[#E95D49]' : 'text-[#FAFAFA]/85'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              )}

              <a
                href={business.phoneHref}
                className="flex items-center gap-2 font-inter text-[14px] text-[#FAFAFA]/70 py-3"
              >
                <Phone size={15} strokeWidth={1.5} />
                {business.phoneDisplay}
              </a>

              <div className="mt-2 pt-4 border-t border-white/[0.06]">
                <a
                  href={business.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full px-5 py-3.5 rounded-full font-inter text-[14px] font-bold tracking-[0.08em] bg-[#E95D49] text-[#FAFAFA] hover:bg-[#D8503D] transition-colors duration-300"
                >
                  Varaa aika
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Page content (spacer for fixed nav) */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#1B2340] pt-14 md:pt-16 pb-10 md:pb-12 px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={business.logo} alt={business.name} className="h-10 w-10 rounded-full" />
                <div>
                  <h3 className="font-inter text-[15px] font-semibold text-white leading-tight">{business.name}</h3>
                  <p className="font-inter text-[12px] text-white/40">{business.tagline}</p>
                </div>
              </div>
              <ul className="space-y-2">
                <li className="font-inter text-[14px] text-white/55 flex items-center gap-2">
                  <MapPin size={14} className="shrink-0" /> {business.address}
                </li>
                <li>
                  <a href={business.phoneHref} className="font-inter text-[14px] text-white/55 hover:text-white transition-colors flex items-center gap-2 no-underline">
                    <Phone size={14} className="shrink-0" /> {business.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${business.email}`} className="font-inter text-[14px] text-white/55 hover:text-white transition-colors flex items-center gap-2 no-underline">
                    <Mail size={14} className="shrink-0" /> {business.email}
                  </a>
                </li>
              </ul>
            </div>

            {footerColumns.map((col) => (
              <div key={col.title}>
                <h4 className="font-inter text-[13px] font-semibold tracking-wide text-white mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="font-inter text-[14px] text-white/55 hover:text-white transition-colors no-underline">
                          {link.label}
                        </a>
                      ) : link.href.startsWith('tel:') || link.href.startsWith('mailto:') ? (
                        <a href={link.href} className="font-inter text-[14px] text-white/55 hover:text-white transition-colors no-underline">
                          {link.label}
                        </a>
                      ) : (
                        <Link to={link.href} className="font-inter text-[14px] text-white/55 hover:text-white transition-colors no-underline">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h4 className="font-inter text-[13px] font-semibold tracking-wide text-white mb-4">Aukioloajat</h4>
              <ul className="space-y-2">
                {business.openingHours.map((row) => (
                  <li key={row.days} className="font-inter text-[14px] text-white/55">
                    <span className="text-white/80">{row.days}</span>
                    <br />
                    <span>{row.hours}</span>
                  </li>
                ))}
              </ul>
              <HolidayNotice variant="dark" className="mt-4" />
            </div>
          </div>

          <div className="border-t border-white/[0.06] pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="font-inter text-[12px] text-white/40">© 2026 {business.legalName}. Kaikki oikeudet pidätetään.</p>
            <p className="font-inter text-[12px] text-white/35">Maksutavat: {business.paymentMethods.join(', ')}</p>
            <p className="font-inter text-[12px] text-white/35">
              Verkkosivut toteuttanut:{' '}
              <a
                href="https://holvatoimisto.fi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/45 hover:text-white/70 transition-colors no-underline"
              >
                Holva Toimisto
              </a>
            </p>
            <a href={business.phoneHref} className="text-white/40 hover:text-white/70 transition-colors">
              <Phone size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
