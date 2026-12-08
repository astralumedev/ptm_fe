import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useBlock } from '../../content/block';
import { promotionsBlock, contentKey, Promotion } from '../../content/blocks/promotions';
import { liveOnly } from '../../content/visibility';

const WINDOW_MS: Record<Promotion['frequency'], number> = {
  visit: 0,
  day: 86_400_000,
  week: 7 * 86_400_000,
  once: Infinity,
};

function seenRecently(key: string, frequency: Promotion['frequency']) {
  try {
    if (frequency === 'visit') return sessionStorage.getItem(key) !== null;
    const at = Number(localStorage.getItem(key));
    return at > 0 && Date.now() - at < WINDOW_MS[frequency];
  } catch {
    return false;
  }
}

function markSeen(key: string, frequency: Promotion['frequency']) {
  try {
    (frequency === 'visit' ? sessionStorage : localStorage).setItem(key, String(Date.now()));
  } catch {
    /* storage blocked */
  }
}

/** Shows the first live promotion once per visit/day/week, as configured in the CMS. */
export default function PromoPopup() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { items } = useBlock(promotionsBlock);
  const [open, setOpen] = useState<Promotion | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Never on the mall map: someone who just scanned a QR code in the mall wants directions, not an ad.
  const onMap = pathname.startsWith('/mall-map') || pathname.startsWith('/q/');
  const promo = onMap
    ? undefined
    : liveOnly(items).find((p) => p.title?.trim() && (p.pages !== 'home' || pathname === '/'));
  const key = promo
    ? 'ptm-promo:' + contentKey([promo.title, promo.text, promo.image, promo.buttonLink])
    : '';

  useEffect(() => {
    if (!promo || open || seenRecently(key, promo.frequency || 'day')) return;
    const t = setTimeout(() => setOpen(promo), Math.max(0, Number(promo.delaySeconds) || 0) * 1000);
    return () => clearTimeout(t);
    // Re-evaluate when the promotion or page changes, not on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, pathname]);

  const close = () => {
    if (open) markSeen(key, open.frequency || 'day');
    setOpen(null);
  };

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const go = () => {
    const link = open?.buttonLink?.trim();
    close();
    if (!link) return;
    if (link.startsWith('/')) navigate(link);
    else window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-[#14110F]/65 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="promo-title"
            className="relative w-full max-w-md max-h-[calc(100dvh-32px)] overflow-y-auto bg-[#FAF7F2] text-[#1A1715] rounded-md border border-[#1A1715]/15 shadow-2xl"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-3 right-3 z-10 grid place-items-center w-10 h-10 rounded-md bg-[#14110F]/70 text-white hover:bg-[#14110F] cursor-pointer transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            {open.image && (
              <button
                type="button"
                onClick={go}
                className="block w-full cursor-pointer"
                aria-label={open.buttonLabel || open.title}
              >
                <img
                  src={open.image}
                  alt=""
                  decoding="async"
                  className="w-full max-h-[45vh] sm:max-h-[55vh] object-cover"
                />
              </button>
            )}
            <div className="p-6 sm:p-7 text-center">
              <h2
                id="promo-title"
                className="text-xl sm:text-2xl font-normal text-[#1A1715] font-arizona-flare pb-3 border-b border-[#1A1715]/10 mb-4"
              >
                {open.title}
              </h2>
              {open.text && (
                <p
                  className="text-sm text-[#5C554E] leading-relaxed mb-5"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
                >
                  {open.text}
                </p>
              )}
              <div className="flex items-center justify-center gap-3">
                {open.buttonLabel && open.buttonLink && (
                  <button type="button" onClick={go} className="btn-primary">
                    <span>{open.buttonLabel}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={close}
                  className="px-3 py-3 text-xs font-semibold text-[#5C554E] hover:text-[#1A1715] tracking-wide cursor-pointer"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
                >
                  Dismiss
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
