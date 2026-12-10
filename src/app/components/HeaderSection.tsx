import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMallHours } from '@/content/blocks/site';
import { CmsLink } from '@/content/CmsLink';
import { useBlock, useBundle } from '@/content/block';
import { liveOnly } from '@/content/visibility';
import { homeHeroBlock, type HeroSlide } from '@/content/blocks/home';
import { getMallLiveStatus } from '@/lib/mallStatus';

/** Subtle scrim tints staff can pick; preserves full-color architectural photography. */
const HERO_SCRIMS: Record<string, string> = {
  maroon: 'linear-gradient(180deg, rgba(20,17,15,0.22) 0%, rgba(28,14,16,0.46) 52%, rgba(20,14,14,0.92) 100%)',
  navy: 'linear-gradient(180deg, rgba(16,18,36,0.24) 0%, rgba(20,23,58,0.48) 52%, rgba(14,16,38,0.92) 100%)',
  charcoal: 'linear-gradient(180deg, rgba(18,17,16,0.20) 0%, rgba(22,20,19,0.45) 52%, rgba(18,17,16,0.92) 100%)',
};

const DUMMY_TITLES = new Set([
  'Festive Shopping Extravaganza 2026',
  'QFX Cinemas New 4K Screen Unveiling',
  'QFX Cinemas 4K Laser Experience',
  'Mustang Thakali Food & Wine Fest',
  'Thakali Kitchens & Specialty Coffee',
  'New Luxury Fashion Boutiques Opening',
  'Four Floors in Chipledhunga',
]);

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&ldquo;/gi, '“')
    .replace(/&rdquo;/gi, '”')
    .replace(/&lsquo;/gi, '‘')
    .replace(/&rsquo;/gi, '’')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

const HeaderSection = () => {
  const hours = useMallHours();
  const bundle = useBundle();
  const hero = useBlock(homeHeroBlock);
  const liveStatus = getMallLiveStatus();

  const slides = useMemo(() => {
    const configured = liveOnly(hero.slides || []);
    const isDefaultDummy = configured.length > 0 && configured.every((s) => DUMMY_TITLES.has(s.title));

    if (configured.length > 0 && !isDefaultDummy) {
      return configured;
    }

    const apiSlides: HeroSlide[] = [];

    if (bundle?.events && bundle.events.length > 0) {
      liveOnly(bundle.events).slice(0, 3).forEach((e) => {
        apiSlides.push({
          title: e.title,
          category: (e.tag || e.category || 'Event').toUpperCase(),
          date: e.date,
          summary: e.description,
          imageUrl: e.imageUrl,
          href: '/latest#events',
        });
      });
    }

    if (bundle?.offers && bundle.offers.length > 0) {
      liveOnly(bundle.offers).slice(0, 2).forEach((o) => {
        apiSlides.push({
          title: `${o.storeName}: ${o.title}`,
          category: (o.badge || 'Offer').toUpperCase(),
          date: o.validUntil ? `Valid until ${o.validUntil}` : undefined,
          summary: `${o.discount ? o.discount + ' · ' : ''}${o.description}`,
          imageUrl: o.imageUrl,
          href: '/latest#offers',
        });
      });
    }

    if (apiSlides.length < 4 && bundle?.blogs && bundle.blogs.length > 0) {
      const sortedBlogs = [...bundle.blogs].sort(
        (a, b) => new Date(b.created_on || 0).getTime() - new Date(a.created_on || 0).getTime()
      );
      sortedBlogs.slice(0, Math.max(0, 4 - apiSlides.length)).forEach((b) => {
        const plain = stripHtml(b.content || '');
        const textSummary = plain.slice(0, 140);
        const parsedDate = b.created_on ? new Date(b.created_on) : null;
        const formattedDate =
          parsedDate && !Number.isNaN(parsedDate.getTime())
            ? parsedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
            : undefined;
        apiSlides.push({
          title: b.title,
          category: apiSlides.length === 0 ? 'FEATURED STORY' : 'JOURNAL',
          date: formattedDate,
          summary: textSummary ? (plain.length > 140 ? `${textSummary}…` : textSummary) : 'Stories from Pokhara Trade Mall.',
          imageUrl: b.cover_image?.data?.full_url || '/mall_images/IMG_1360.webp',
          href: `/blogs/${b.slug}`,
        });
      });
    }

    return apiSlides.length > 0 ? apiSlides : configured;
  }, [hero.slides, bundle?.events, bundle?.offers, bundle?.blogs]);

  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalMs = Math.max(2, Number(hero.intervalSeconds) || 5) * 1000;

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveStoryIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [slides.length, intervalMs, isPaused]);

  const scrim = HERO_SCRIMS[hero.tone || 'maroon'] || HERO_SCRIMS.maroon;
  const activeIndex = slides.length ? activeStoryIndex % slides.length : 0;
  const activeStory = slides.length ? slides[activeIndex] : null;
  const visibleCards = slides.slice(0, 4);

  const stepSlide = (delta: number) => {
    if (!slides.length) return;
    setActiveStoryIndex((prev) => (prev + delta + slides.length) % slides.length);
  };

  return (
    <section className="relative w-full bg-[#FAF7F2]">
      {/* Full-Bleed Architectural Hero */}
      <div className="relative w-full min-h-[68svh] sm:min-h-[76svh] max-h-[820px] flex flex-col justify-end overflow-hidden bg-[#14110F] text-[#FAF7F2]">
        <img
          fetchPriority="high"
          decoding="async"
          src={hero.backgroundUrl}
          alt={hero.backgroundAlt}
          className="absolute inset-0 object-cover object-center w-full h-full pointer-events-none"
        />

        {/* Editorial Directional Scrim (preserves full-color architectural photo above) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: scrim }}
        />

        {/* Main Hero Typography & Actions */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 pt-24 pb-8 sm:pb-12">
          <div className="max-w-3xl">
            {/* Location + Live Status Eyebrow */}
            <div
              className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E6DDD0] mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
            >
              <span>Chipledhunga, Pokhara</span>
              <span className="text-white/35" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-[#FAF7F2]">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    liveStatus.isOpen ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                  aria-hidden="true"
                />
                {liveStatus.isOpen ? `Open Today ${hours.shortHours}` : liveStatus.label}
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-normal text-[#FAF7F2] tracking-[-0.02em] leading-[1.04] mb-4"
              style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
            >
              {hero.title}
            </h1>

            <p
              className="text-[#E6DDD0] text-sm sm:text-base md:text-lg leading-relaxed max-w-xl font-normal mb-7"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
            >
              {hero.intro}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              {(hero.buttons || [])
                .filter((btn) => btn && btn.label)
                .map((btn, i) => (
                  <CmsLink
                    key={i}
                    href={btn.href}
                    className={`${btn.style === 'dark' ? 'btn-dark' : 'btn-primary'} justify-center`}
                  >
                    <span>{btn.label}</span>
                    {btn.style !== 'dark' && (
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </CmsLink>
                ))}
            </div>
          </div>
        </div>

        {/* Bottom Architectural Quick-Info Strip */}
        <div
          className="relative z-10 w-full border-t border-white/15 bg-[#14110F]/75 backdrop-blur-md"
          style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/12">
            <div className="py-3 sm:py-3.5 sm:pr-6 flex items-center justify-between sm:block">
              <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#A6844E] font-semibold block">
                Hours
              </span>
              <span className="text-xs sm:text-[13px] font-medium text-[#FAF7F2]">
                {hours.todayHours}
              </span>
            </div>

            <CmsLink
              href="/mall-map"
              className="py-3 sm:py-3.5 sm:px-6 flex items-center justify-between group no-underline hover:bg-white/5 transition-colors"
            >
              <div>
                <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#A6844E] font-semibold block">
                  Mall Map
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-[#FAF7F2] group-hover:text-white">
                  4 Floors &amp; Store Directions
                </span>
              </div>
              <span className="text-[#FAF7F2]/70 group-hover:translate-x-1 transition-transform text-sm" aria-hidden="true">→</span>
            </CmsLink>

            <CmsLink
              href="/qfx"
              className="py-3 sm:py-3.5 sm:pl-6 flex items-center justify-between group no-underline hover:bg-white/5 transition-colors"
            >
              <div>
                <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#A6844E] font-semibold block">
                  QFX Cinemas
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-[#FAF7F2] group-hover:text-white">
                  Now Showing
                </span>
              </div>
              <span className="text-[#FAF7F2]/70 group-hover:translate-x-1 transition-transform text-sm" aria-hidden="true">→</span>
            </CmsLink>
          </div>
        </div>
      </div>

      {/* Editorial "What's On" Spotlight Band (Outside the Hero, Warm Alabaster Canvas) */}
      {activeStory && (
        <div
          className="w-full bg-[#FAF7F2] border-b border-[#1A1715]/10 py-10 sm:py-14"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#1A1715]/10">
              <h2
                className="text-2xl sm:text-3xl font-normal text-[#1A1715] tracking-[-0.015em]"
                style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
              >
                {hero.showcaseTitle || "What's On"}
              </h2>

              <div className="flex items-center gap-2">
                <CmsLink href="/latest" className="btn-link mr-2">
                  All Updates →
                </CmsLink>
                {slides.length > 1 && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => stepSlide(-1)}
                      aria-label="Previous spotlight"
                      className="w-11 h-11 rounded-md border border-[#1A1715]/15 bg-[#FAF7F2] text-[#1A1715] hover:border-[#801424] hover:text-[#801424] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => stepSlide(1)}
                      aria-label="Next spotlight"
                      className="w-11 h-11 rounded-md border border-[#1A1715]/15 bg-[#FAF7F2] text-[#1A1715] hover:border-[#801424] hover:text-[#801424] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center"
              >
                <div className="md:col-span-6 lg:col-span-5">
                  <CmsLink
                    href={activeStory.href}
                    className="block relative aspect-[16/10] rounded-md overflow-hidden bg-[#E6DDD0] group no-underline"
                  >
                    <img
                      decoding="async"
                      src={activeStory.imageUrl || '/mall_images/IMG_1360.webp'}
                      alt={activeStory.title}
                      className="object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </CmsLink>
                </div>

                <div className="md:col-span-6 lg:col-span-7 flex flex-col justify-between space-y-4">
                  <div
                    className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C554E]"
                    style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
                  >
                    <span className="text-[#801424]">{activeStory.category}</span>
                    {activeStory.date && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{activeStory.date}</span>
                      </>
                    )}
                  </div>

                  <h2
                    className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#1A1715] leading-snug tracking-[-0.015em]"
                    style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                  >
                    <CmsLink
                      href={activeStory.href}
                      className="hover:text-[#801424] transition-colors no-underline"
                    >
                      {activeStory.title}
                    </CmsLink>
                  </h2>

                  <p
                    className="text-sm sm:text-base text-[#5C554E] leading-relaxed max-w-2xl line-clamp-3"
                    style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
                  >
                    {activeStory.summary}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <CmsLink href={activeStory.href} className="btn-secondary">
                      <span>Read Details</span>
                      <span aria-hidden="true">→</span>
                    </CmsLink>

                    {/* 44x44px Accessible Slide Indicators */}
                    {slides.length > 1 && (
                      <div className="flex items-center" role="tablist" aria-label="Spotlight slides">
                        {slides.map((item, idx) => {
                          const isActive = activeIndex === idx;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setActiveStoryIndex(idx)}
                              aria-label={`Slide ${idx + 1}: ${item.title}`}
                              aria-selected={isActive}
                              role="tab"
                              className="grid place-items-center w-11 h-11 cursor-pointer group/dot"
                            >
                              <span
                                className={`block h-1.5 rounded-full transition-all duration-300 ${
                                  isActive
                                    ? 'w-7 bg-[#801424]'
                                    : 'w-2 bg-[#1A1715]/25 group-hover/dot:bg-[#1A1715]/55'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {visibleCards.length > 1 && (
              <div
                className={`mt-8 pt-6 border-t border-[#1A1715]/10 grid grid-cols-1 sm:grid-cols-2 ${
                  visibleCards.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                } gap-4 sm:gap-5`}
              >
                {visibleCards.map((item, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <CmsLink
                      key={item.href + idx}
                      href={item.href}
                      onMouseEnter={() => setActiveStoryIndex(idx)}
                      onFocus={() => setActiveStoryIndex(idx)}
                      className={`group flex flex-col rounded-md overflow-hidden bg-white border transition-colors no-underline ${
                        isActive
                          ? 'border-[#801424]/50 shadow-xs'
                          : 'border-[#1A1715]/12 hover:border-[#801424]/40'
                      }`}
                    >
                      <div className="relative aspect-[16/10] bg-[#E6DDD0] overflow-hidden">
                        <img
                          loading="lazy"
                          decoding="async"
                          src={item.imageUrl || '/mall_images/IMG_1360.webp'}
                          alt={item.title}
                          className="object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 flex-1 flex flex-col gap-1.5">
                        <div
                          className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5C554E]"
                          style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
                        >
                          <span className="text-[#801424]">{item.category}</span>
                          {item.date && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="truncate">{item.date}</span>
                            </>
                          )}
                        </div>
                        <h3
                          className="text-base font-normal text-[#1A1715] group-hover:text-[#801424] transition-colors leading-snug line-clamp-2"
                          style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                        >
                          {item.title}
                        </h3>
                      </div>
                    </CmsLink>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default HeaderSection;
