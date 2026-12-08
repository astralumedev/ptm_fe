import { useState, useEffect, useMemo, useRef } from 'react';
import { useBlock, useBundle } from '@/content/block';
import { CmsLink } from '@/content/CmsLink';
import { liveOnly } from '@/content/visibility';
import { homeQfxBlock, type Movie } from '@/content/blocks/home';
import { fetchQfxMoviesWithCache, getCachedQfxMovies } from '@/services/qfxService';
import { motion } from 'framer-motion';
import { FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function QFXSection() {
  const bundle = useBundle();
  const content = useBlock(homeQfxBlock);
  const qfxStore = bundle?.stores?.find((s) => s.slug === 'qfx-cinemas' || s.name.toLowerCase().includes('qfx'));
  const logoUrl = content.logoUrl || qfxStore?.logo?.data?.full_url || '/stores/qfx/qfx.png';
  const blockMovies = useMemo(() => liveOnly(content.movies), [content.movies]);

  const [liveMovies, setLiveMovies] = useState<Movie[]>(() => {
    const cached = getCachedQfxMovies();
    if (cached && cached.length > 0) {
      const running = cached.filter((m) => !m.isUpcoming);
      return (running.length > 0 ? running : cached.slice(0, 7)).map((m) => ({
        title: m.title,
        genre: m.genre,
        rating: m.rating,
        duration: m.duration,
        language: m.language,
        format: m.format,
        posterUrl: m.posterUrl,
        showtimes: [],
        href: m.bookingUrl,
      }));
    }
    return [];
  });
  const [loading, setLoading] = useState<boolean>(() => liveMovies.length === 0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    const loadMovies = async () => {
      try {
        if (liveMovies.length === 0) setLoading(true);
        const parsed = await fetchQfxMoviesWithCache();
        if (cancelled) return;

        const running = parsed.filter((m) => !m.isUpcoming);
        const targetList = running.length > 0 ? running : parsed.slice(0, 7);

        const mapped: Movie[] = targetList.map((m) => ({
          title: m.title,
          genre: m.genre,
          rating: m.rating,
          duration: m.duration,
          language: m.language,
          format: m.format,
          posterUrl: m.posterUrl,
          showtimes: [],
          href: m.bookingUrl,
        }));

        if (!cancelled && mapped.length > 0) {
          setLiveMovies(mapped);
        }
      } catch {
        // network or parse error
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadMovies();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const movies = liveMovies.length > 0 ? liveMovies : (loading ? [] : blockMovies);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (content.show === false) return null;

  return (
    <section className="w-full py-16 md:py-24 bg-[#121010] text-[#FAF7F2] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 relative z-10">
        {/* Heading Section (Safe wrapping on 360px phones; scroll arrows desktop-only) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 mb-10 border-b border-white/12 gap-5">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3.5">
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#FAF7F2] tracking-[-0.02em] leading-[1.08]"
                style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
              >
                {content.title}
              </h2>
              {logoUrl && (
                <img
                  loading="lazy"
                  decoding="async"
                  src={logoUrl}
                  alt="QFX Cinemas Logo"
                  className="h-5 w-auto object-contain brightness-0 invert opacity-80"
                />
              )}
            </div>

            <p
              className="text-[#FAF7F2]/70 text-sm md:text-base leading-relaxed mt-3 max-w-xl"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
            >
              {content.intro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 flex-shrink-0">
            <CmsLink
              href={content.bookUrl}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF7F2] hover:text-[#D4AF72] transition-colors no-underline py-2"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
            >
              <span>{content.bookLabel}</span>
              <FaArrowRight className="w-3 h-3" />
            </CmsLink>

            {/* Desktop Scroll Controls (phones swipe naturally via snap rail) */}
            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScroll('left')}
                aria-label="Scroll movies left"
                className="w-10 h-10 rounded-md border border-white/15 bg-white/5 flex items-center justify-center text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#121010] transition-colors cursor-pointer"
              >
                <FaChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll('right')}
                aria-label="Scroll movies right"
                className="w-10 h-10 rounded-md border border-white/15 bg-white/5 flex items-center justify-center text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#121010] transition-colors cursor-pointer"
              >
                <FaChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* True 2:3 Cinema Poster Rail (artwork unobstructed; metadata cleanly below) */}
        {loading && movies.length === 0 ? (
          <div className="flex gap-5 overflow-x-auto pb-4 select-none" style={{ scrollbarWidth: 'none' }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex-shrink-0 w-[64vw] sm:w-[220px] md:w-[240px] space-y-3 animate-pulse">
                <div className="w-full aspect-[2/3] rounded-md bg-white/5 border border-white/10" />
                <div className="w-24 h-3 bg-white/10 rounded" />
                <div className="w-40 h-5 bg-white/10 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div
            ref={scrollContainerRef}
            className="flex gap-5 md:gap-6 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 select-none"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {movies.map((movie, index) => (
              <motion.div
                key={`${movie.title}-${index}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.25), ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, amount: 0.15 }}
                className="flex-shrink-0 w-[64vw] sm:w-[220px] md:w-[245px] snap-start"
              >
                <CmsLink
                  href={movie.href || content.bookUrl}
                  className="group block w-full cursor-pointer !no-underline"
                  style={{ textDecoration: 'none' }}
                >
                  {/* Uncluttered 2:3 Poster Frame */}
                  <div className="relative w-full aspect-[2/3] rounded-md overflow-hidden bg-[#1B1817] border border-white/10">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                    {movie.format && (
                      <span
                        className="absolute top-2.5 left-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FAF7F2] bg-[#121010]/85 backdrop-blur-xs px-2 py-0.5 rounded-sm border border-white/15"
                        style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
                      >
                        {movie.format}
                      </span>
                    )}
                  </div>

                  {/* Clean Metadata & Title Below Poster */}
                  <div
                    className="pt-3.5 text-left space-y-1.5"
                    style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
                  >
                    <div className="text-[11px] uppercase tracking-[0.12em] text-[#D4AF72] font-medium truncate">
                      {[movie.genre, movie.duration].filter(Boolean).join(' · ')}
                    </div>

                    <h3
                      className="text-lg sm:text-xl font-normal text-[#FAF7F2] group-hover:text-white leading-snug line-clamp-2"
                      style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                    >
                      {movie.title}
                    </h3>

                    <div className="pt-0.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FAF7F2]/75 group-hover:text-[#D4AF72] transition-colors">
                      <span>{content.reserveLabel}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true">→</span>
                    </div>
                  </div>
                </CmsLink>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
