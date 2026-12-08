import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useMenuItems } from './navData';
import { useSiteNav, useMallHours } from '@/content/blocks/site';
import { CmsLink } from '@/content/CmsLink';
import { getMallLiveStatus } from '@/lib/mallStatus';

interface MobileNavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileNavigationDrawer: React.FC<MobileNavigationDrawerProps> = ({ isOpen, onClose }) => {
  const menuItems = useMenuItems();
  const nav = useSiteNav();
  const hours = useMallHours();
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const location = useLocation();
  const liveStatus = getMallLiveStatus();

  const onCloseRef = React.useRef(onClose);
  onCloseRef.current = onClose;

  // Close menu on route change
  useEffect(() => {
    onCloseRef.current();
  }, [location.pathname]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-[#14110F]/60 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative w-[86vw] max-w-sm sm:max-w-md h-full h-[100dvh] bg-[#FAF7F2] text-[#1A1715] shadow-2xl flex flex-col z-10 overflow-hidden"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
          >
            <div className="ptm-dhaka-trim flex-shrink-0" aria-hidden="true" />

            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#1A1715]/10 bg-[#F1EBE1] flex-shrink-0">
              <Link to="/" onClick={onClose} className="flex items-center no-underline">
                <img
                  loading="lazy"
                  decoding="async"
                  src={nav.logoUrl}
                  alt={nav.logoAlt}
                  className="h-10 sm:h-11 w-auto object-contain"
                />
              </Link>

              <button
                type="button"
                onClick={onClose}
                className="w-11 h-11 rounded-md text-[#1A1715] hover:text-[#801424] hover:bg-[#1A1715]/8 transition-colors cursor-pointer flex items-center justify-center"
                aria-label="Close menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Quick Status / Mall Timings Badge */}
            <div className="px-5 py-2.5 bg-[#F1EBE1]/60 border-b border-[#1A1715]/10 flex items-center justify-between gap-2 text-xs flex-shrink-0">
              <div className="flex items-center gap-2 text-[#1A1715] font-medium">
                <span
                  className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    liveStatus.isOpen ? 'bg-emerald-600' : 'bg-amber-600'
                  }`}
                  aria-hidden="true"
                />
                <span>{hours.todayHours}</span>
              </div>
              <span className="text-[11px] font-semibold text-[#801424] uppercase tracking-wider">
                {hours.badge || liveStatus.label}
              </span>
            </div>

            {/* Navigation List (Scrollable) */}
            <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
              {menuItems.map((item) => {
                const hasSub = !!item.subGroups;
                const isSubOpen = openSubmenu === item.label;
                const isCurrent = item.href && location.pathname === item.href;

                if (!hasSub) {
                  return (
                    <CmsLink
                      key={item.label}
                      href={item.href || '#'}
                      onClick={onClose}
                      className={`flex items-center justify-between px-4 py-3.5 rounded-md font-semibold text-sm tracking-[0.06em] uppercase transition-colors no-underline ${
                        isCurrent
                          ? 'bg-[#801424] text-[#FAF7F2]'
                          : 'text-[#1A1715] hover:text-[#801424] hover:bg-[#F1EBE1]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg
                        className={`w-4 h-4 ${isCurrent ? 'text-[#FAF7F2]' : 'text-[#5C554E]'}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </CmsLink>
                  );
                }

                return (
                  <div key={item.label} className="rounded-md overflow-hidden border border-[#1A1715]/10 bg-[#F1EBE1]/45">
                    <button
                      type="button"
                      onClick={() => setOpenSubmenu(isSubOpen ? null : item.label)}
                      aria-expanded={isSubOpen}
                      className={`w-full flex items-center justify-between px-4 py-3.5 font-semibold text-sm tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                        isSubOpen ? 'text-[#801424] bg-[#F1EBE1]' : 'text-[#1A1715] hover:text-[#801424] hover:bg-[#F1EBE1]/80'
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isSubOpen ? 'rotate-180 text-[#801424]' : 'text-[#5C554E]'
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    <AnimatePresence>
                      {isSubOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden bg-[#FAF7F2] px-3 py-2.5 space-y-3 border-t border-[#1A1715]/10"
                        >
                          {item.subGroups?.map((group, gIdx) => (
                            <div key={gIdx} className="space-y-1">
                              {group.title && (
                                <div className="text-[11px] font-bold tracking-[0.12em] text-[#801424] uppercase pt-1 pb-1.5 px-2.5 border-b border-[#1A1715]/10">
                                  {group.title}
                                </div>
                              )}
                              <div className="space-y-0.5 pt-1">
                                {group.items.map((subItem) => (
                                  <CmsLink
                                    key={subItem.label}
                                    href={subItem.href}
                                    onClick={onClose}
                                    className="flex items-center px-3 py-2.5 text-sm text-[#3D3833] hover:text-[#801424] hover:bg-[#F1EBE1]/70 rounded-md font-medium transition-colors no-underline"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#801424] mr-2.5 flex-shrink-0" />
                                    <span>{subItem.label}</span>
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
            </nav>

            {/* Bottom Quick Action Footer */}
            <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#1A1715]/10 bg-[#F1EBE1] flex flex-col gap-2.5 flex-shrink-0">
              <CmsLink
                href={nav.mapLink}
                onClick={onClose}
                className="btn-primary w-full text-center justify-center flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{nav.drawerMapLabel}</span>
              </CmsLink>
              <div className="flex items-center justify-between text-xs text-[#5C554E] px-1">
                <span>{nav.drawerLocation}</span>
                <CmsLink href={nav.drawerContactLink} onClick={onClose} className="text-[#801424] font-semibold hover:underline py-1">
                  {nav.drawerContactLabel}
                </CmsLink>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default MobileNavigationDrawer;
