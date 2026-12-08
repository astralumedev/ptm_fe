import { useState, useEffect, useMemo, useRef } from 'react';
import { useBlock } from '@/content/block';
import { liveOnly } from '@/content/visibility';
import { homeQfxBlock, type Movie } from '@/content/blocks/home';
import { fetchQfxMoviesWithCache, getCachedQfxMovies } from '@/services/qfxService';
import { motion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaExternalLinkAlt } from 'react-icons/fa';

const QFX_URL = 'https://www.qfxcinemas.com';

export default function QFXSection() {
  const content = useBlock(homeQfxBlock);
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
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const movies = liveMovies.length > 0 ? liveMovies : loading ? [] : blockMovies;

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (content.show === false) return null;

  const sectionHeading =
    !content.title || content.title === 'QFX Cinemas' || content.title.startsWith('QFX Cinemas')
      ? 'Now Showing'
      : content.title;
  const sectionIntro =
    !content.intro ||
    content.intro.startsWith('Now showing on the top floor') ||
    content.intro.startsWith('Experience blockbusters')
      ? 'QFX Cinemas · 4th Floor, Pokhara Trade Mall'
      : content.intro;
  const externalUrl = content.bookUrl?.startsWith('http') ? content.bookUrl : QFX_URL;
  const externalLabel =
    !content.bookLabel || content.bookLabel === 'All Showtimes' || content.bookLabel === 'Book Tickets'
      ? 'Visit QFX Cinemas'
      : content.bookLabel;
  const cardCtaLabel =
    !content.reserveLabel || content.reserveLabel === 'Reserve Seats' ? 'Book on QFX' : content.reserveLabel;

  return (
    <section className="w-full py-16 md:py-24 bg-[#FAF7F2] text-[#1A1715] border-b border-[#1A1715]/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10">
        {/* Heading Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 mb-10 border-b border-[#1A1715]/12 gap-5">
          <div className="max-w-2xl">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1715] tracking-[-0.02em] leading-[1.08]"
              style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
            >
              {sectionHeading}
            </h2>

            {sectionIntro && (
              <p
                className="text-[#5C554E] text-sm md:text-base leading-relaxed mt-3 max-w-xl"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
              >
                {sectionIntro}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 flex-shrink-0">
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-link"
            >
              <span>{externalLabel}</span>
              <FaExternalLinkAlt className="w-3 h-3" />
            </a>

            {/* Desktop Scroll Controls (phones swipe naturally via snap rail) */}
            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScroll('left')}
                aria-label="Scroll movies left"
                className="w-10 h-10 rounded-md border border-[#1A1715]/15 bg-white flex items-center justify-center text-[#1A1715] hover:border-[#801424] hover:text-[#801424] transition-colors cursor-pointer"
              >
                <FaChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll('right')}
                aria-label="Scroll movies right"
                className="w-10 h-10 rounded-md border border-[#1A1715]/15 bg-white flex items-center justify-center text-[#1A1715] hover:border-[#801424] hover:text-[#801424] transition-colors cursor-pointer"
              >
                <FaChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* True 2:3 Cinema Poster Rail */}
        {loading && movies.length === 0 ? (
          <div className="flex gap-5 overflow-x-auto pb-4 select-none" style={{ scrollbarWidth: 'none' }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex-shrink-0 w-[64vw] sm:w-[220px] md:w-[240px] space-y-3 animate-pulse">
                <div className="w-full aspect-[2/3] rounded-md bg-[#F1EBE1] border border-[#1A1715]/10" />
                <div className="w-24 h-3 bg-[#F1EBE1] rounded" />
                <div className="w-40 h-5 bg-[#F1EBE1] rounded" />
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
                transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25), ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, amount: 0.15 }}
                className="flex-shrink-0 w-[64vw] sm:w-[220px] md:w-[245px] snap-start"
              >
                <a
                  href={movie.href?.startsWith('http') ? movie.href : externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block w-full cursor-pointer no-underline"
                >
                  {/* Uncluttered 2:3 Poster Frame */}
                  <div className="relative w-full aspect-[2/3] rounded-md overflow-hidden bg-[#F1EBE1] border border-[#1A1715]/10">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                  </div>

                  {/* Clean Metadata & Title Below Poster */}
                  <div
                    className="pt-3 text-left space-y-1"
                    style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
                  >
                    <h3
                      className="text-lg sm:text-xl font-normal text-[#1A1715] group-hover:text-[#801424] transition-colors leading-snug line-clamp-2"
                      style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                    >
                      {movie.title}
                    </h3>

                    <div className="text-xs text-[#5C554E] truncate">
                      {[movie.genre, movie.duration].filter(Boolean).join(' · ')}
                    </div>

                    <div className="pt-0.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#801424]">
                      <span>{cardCtaLabel}</span>
                      <FaExternalLinkAlt className="w-2.5 h-2.5" />
                    </div>
                  </div>
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
