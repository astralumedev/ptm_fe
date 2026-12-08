import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import MobileMenuToggle from './MobileMenuToggle';
import MobileNavigationDrawer from './MobileNavigationDrawer';
import { useMenuItems } from './navData';
import { useSiteNav, useMallHours } from '@/content/blocks/site';
import { CmsLink } from '@/content/CmsLink';
import { getMallLiveStatus } from '@/lib/mallStatus';

export interface NavigationBarProps {
  variant?: 'light' | 'dark' | 'transparent';
}

const NavigationBar: React.FC<NavigationBarProps> = ({ variant = 'light' }) => {
  const menuItems = useMenuItems();
  const nav = useSiteNav();
  const hours = useMallHours();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [hoursOpen, setHoursOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const liveStatus = getMallLiveStatus();

  const isDark = variant === 'dark';

  // Close open dropdowns on route change or Escape
  useEffect(() => {
    setActiveDropdown(null);
    setHoursOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setHoursOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
        setHoursOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className="sticky top-0 w-full z-50"
      style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
    >
      {!isDark && <div className="ptm-dhaka-trim" aria-hidden="true" />}

      <nav
        className={`w-full backdrop-blur-md border-b transition-colors ${
          isDark
            ? 'bg-[#121010]/95 border-white/10 text-[#FAF7F2]'
            : 'bg-[#FAF7F2]/95 border-[#1A1715]/10 text-[#1A1715]'
        }`}
      >
        <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 md:px-8 lg:px-10">
          <div className="relative flex h-16 sm:h-[74px] items-center justify-between gap-4">
            {/* Logo on Left */}
            <div className="relative z-20 flex items-center flex-shrink-0">
              <Link
                to="/"
                className={`flex items-center no-underline hover:no-underline transition-opacity hover:opacity-90 ${
                  isDark ? 'bg-[#FAF7F2] px-2.5 py-1 rounded-sm' : ''
                }`}
              >
                <img
                  fetchPriority="high"
                  decoding="async"
                  src={nav.logoUrl}
                  alt={nav.logoAlt}
                  className={`${
                    isDark
                      ? 'w-28 sm:w-32 md:w-36 max-h-9 sm:max-h-10'
                      : 'w-32 sm:w-36 md:w-44 max-h-12 sm:max-h-14'
                  } h-auto object-contain`}
                />
              </Link>
            </div>

            {/* Desktop Centered Navigation Links (Clean Sans, No All-Caps Display Serif) */}
            <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 z-20">
              {menuItems.map((item, index) => {
                const hasSub = !!item.subGroups;
                const isDropdownOpen = activeDropdown === item.label;
                const isRightAligned = index >= menuItems.length / 2;
                const isActive = item.href && location.pathname === item.href;

                if (!hasSub) {
                  return (
                    <CmsLink
                      key={item.label}
                      href={item.href || '#'}
                      className={`text-[12.5px] font-semibold tracking-[0.12em] uppercase no-underline hover:no-underline transition-colors whitespace-nowrap py-2 border-b-2 ${
                        isActive
                          ? isDark
                            ? 'text-[#E8B8BE] border-[#E8B8BE]'
                            : 'text-[#801424] border-[#801424]'
                          : isDark
                          ? 'text-[#FAF7F2]/85 border-transparent hover:text-white'
                          : 'text-[#1A1715]/85 border-transparent hover:text-[#801424]'
                      }`}
                    >
                      {item.label}
                    </CmsLink>
                  );
                }

                return (
                  <div
                    key={item.label}
                    className="relative py-2"
                    onMouseEnter={() => setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveDropdown(isDropdownOpen ? null : item.label)}
                      aria-expanded={isDropdownOpen}
                      className={`flex items-center space-x-1.5 text-[12.5px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap cursor-pointer transition-colors ${
                        isDropdownOpen
                          ? isDark
                            ? 'text-[#E8B8BE]'
                            : 'text-[#801424]'
                          : isDark
                          ? 'text-[#FAF7F2]/85 hover:text-white'
                          : 'text-[#1A1715]/85 hover:text-[#801424]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isDropdownOpen
                            ? isDark
                              ? 'rotate-180 text-[#E8B8BE]'
                              : 'rotate-180 text-[#801424]'
                            : isDark
                            ? 'text-white/50'
                            : 'text-[#5C554E]'
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Dropdown Menu Overlay */}
                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className={`absolute top-full mt-1 border rounded-md shadow-xl p-4 z-50 ${
                            isDark
                              ? 'bg-[#1B1817] border-white/15 text-[#FAF7F2]'
                              : 'bg-[#FAF7F2] border-[#1A1715]/15 text-[#1A1715]'
                          } ${isRightAligned ? 'right-0 left-auto' : 'left-0 right-auto'} ${
                            item.subGroups && item.subGroups.length > 1
                              ? 'w-[440px] max-w-[90vw] grid grid-cols-2 gap-6'
                              : 'min-w-[220px] whitespace-nowrap'
                          }`}
                        >
                          {item.subGroups?.map((group, gIdx) => (
                            <div key={gIdx} className="space-y-2">
                              {group.title && (
                                <div
                                  className={`text-[11px] font-bold tracking-[0.14em] uppercase pb-1.5 border-b ${
                                    isDark
                                      ? 'text-[#D4AF72] border-white/10'
                                      : 'text-[#801424] border-[#1A1715]/10'
                                  }`}
                                >
                                  {group.title}
                                </div>
                              )}
                              <div className="space-y-0.5 pt-0.5">
                                {group.items.map((subItem) => (
                                  <CmsLink
                                    key={subItem.label}
                                    href={subItem.href}
                                    onClick={() => setActiveDropdown(null)}
                                    className={`block px-2.5 py-2 text-[13px] rounded-sm font-medium no-underline hover:no-underline transition-colors ${
                                      isDark
                                        ? 'text-[#FAF7F2]/80 hover:text-white hover:bg-white/8'
                                        : 'text-[#3D3833] hover:text-[#801424] hover:bg-[#F1EBE1]'
                                    }`}
                                  >
                                    {subItem.label}
                                  </CmsLink>
                                ))}
                              </div>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right Section (Desktop lg+): Hours Popover + Mall Map Link */}
            <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
              {/* Hours indicator (compact icon on lg, full text pill on xl+) */}
              <div
                className="relative"
                onMouseEnter={() => setHoursOpen(true)}
                onMouseLeave={() => setHoursOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setHoursOpen((o) => !o)}
                  aria-expanded={hoursOpen}
                  aria-label="Mall operating hours"
                  className={`flex items-center gap-2 px-3 py-2 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                    isDark
                      ? 'border-white/15 bg-white/5 text-[#FAF7F2]/90 hover:border-white/30'
                      : 'border-[#1A1715]/15 bg-[#F1EBE1]/70 text-[#1A1715] hover:border-[#1A1715]/30'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                      liveStatus.isOpen ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="hidden xl:inline whitespace-nowrap">
                    {hours.shortHours}
                  </span>
                  <span className="xl:hidden whitespace-nowrap">Hours</span>
                </button>

                {hoursOpen && (
                  <div
                    className={`absolute top-full right-0 mt-1.5 border rounded-md p-3.5 shadow-xl text-xs min-w-[230px] z-50 ${
                      isDark
                        ? 'bg-[#1B1817] border-white/15 text-[#FAF7F2]'
                        : 'bg-[#FAF7F2] border-[#1A1715]/15 text-[#1A1715]'
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em] pb-2 border-b mb-2.5 ${
                        isDark ? 'text-[#D4AF72] border-white/10' : 'text-[#801424] border-[#1A1715]/10'
                      }`}
                    >
                      <span>{hours.popupTitle}</span>
                      <span className={liveStatus.isOpen ? 'text-emerald-600' : 'text-amber-600'}>
                        {liveStatus.label}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {(hours.rows || []).filter((r) => r.inHeader).map((r, i) => (
                        <div key={i} className="flex justify-between gap-4">
                          <span className={isDark ? 'text-white/70' : 'text-[#5C554E]'}>{r.label}</span>
                          <span className="font-semibold whitespace-nowrap">{r.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Mall Map CTA */}
              <CmsLink
                href={nav.mapLink}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold uppercase tracking-[0.1em] no-underline hover:no-underline transition-colors whitespace-nowrap ${
                  isDark
                    ? 'bg-[#801424] text-[#FAF7F2] hover:bg-[#9E1A2E]'
                    : 'bg-[#801424] text-[#FAF7F2] hover:bg-[#540D18]'
                }`}
              >
                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{nav.mapLabel}</span>
              </CmsLink>
            </div>

            {/* Mobile & Tablet (< lg): 1-tap Search + Mall Map + Menu Toggle (44x44 targets) */}
            <div className="flex lg:hidden items-center gap-0.5">
              <Link
                to="/shops/directory"
                aria-label="Search store directory"
                className={`w-11 h-11 rounded-md flex items-center justify-center transition-colors ${
                  isDark
                    ? 'text-[#FAF7F2] hover:bg-white/10'
                    : 'text-[#1A1715] hover:bg-[#1A1715]/8'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                </svg>
              </Link>
              <CmsLink
                href={nav.mapLink}
                aria-label="Interactive mall map"
                className={`w-11 h-11 rounded-md flex items-center justify-center transition-colors ${
                  isDark
                    ? 'text-[#E8B8BE] hover:bg-white/10'
                    : 'text-[#801424] hover:bg-[#801424]/10'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </CmsLink>
              <MobileMenuToggle onClick={() => setIsMenuOpen(true)} dark={isDark} />
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sliding Navigation Drawer */}
      <MobileNavigationDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </header>
  );
};

export default NavigationBar;
