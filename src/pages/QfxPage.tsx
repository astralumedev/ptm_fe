import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  FaExternalLinkAlt,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaClock,
  FaFilm,
} from 'react-icons/fa';
import NavigationBar from '../app/components/NavigationBar';
import PageHeader from '../app/components/PageHeader';
import PageCtaBanner from '../app/components/PageCtaBanner';
import Footer from '../app/components/Footer';
import { useBlock } from '../content/block';
import { CmsLink } from '../content/CmsLink';
import { qfxPageBlock } from '../content/blocks/pages';
import { fetchQfxMoviesWithCache, getCachedQfxMovies, type ParsedQfxMovie } from '../services/qfxService';

export type QfxMovieItem = ParsedQfxMovie;

const QFX_URL = 'https://www.qfxcinemas.com';

export default function QfxPage() {
  const content = useBlock(qfxPageBlock);

  const [movies, setMovies] = useState<QfxMovieItem[]>(() => {
    const cached = getCachedQfxMovies();
    return cached && cached.length > 0 ? cached : [];
  });
  const [loading, setLoading] = useState<boolean>(() => movies.length === 0);

  useEffect(() => {
    let cancelled = false;
    const loadMovies = async () => {
      try {
        if (movies.length === 0) setLoading(true);
        const parsed = await fetchQfxMoviesWithCache();
        if (!cancelled && parsed.length > 0) {
          setMovies(parsed);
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
  }, []);

  const nowShowing = useMemo(() => {
    const running = movies.filter((m) => !m.isUpcoming);
    return running.length > 0 ? running : movies;
  }, [movies]);

  const pageTitle =
    !content.title || content.title === 'Cinema' || content.title === 'QFX Cinemas'
      ? 'Entertain'
      : content.title;
  const pageSubtitle = content.subtitle || 'QFX Cinemas at Pokhara Trade Mall.';
  const reserveLabel =
    !content.reserveLabel || content.reserveLabel === 'Reserve Seats' ? 'Book on QFX' : content.reserveLabel;
  const locationText =
    !content.location || content.location === 'Pokhara Trade Mall, Chipledhunga'
      ? '4th Floor, Pokhara Trade Mall'
      : content.location;
  const hoursText =
    !content.hours || content.hours.startsWith('8:30 AM') ? 'Daily, 7:00 AM – 12:00 AM' : content.hours;
  const phoneText = content.phone || '+977 61-525500';

  return (
    <div
      className="min-h-screen bg-[#FAF7F2] text-[#1A1715] flex flex-col selection:bg-[#801424] selection:text-white"
      style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
    >
      <NavigationBar />

      <PageHeader
        title={pageTitle}
        subtitle={pageSubtitle}
        breadcrumbs={[{ label: 'Entertain', href: '/entertain' }]}
      />

      <main className="flex-1">
        {/* SECTION 1: NOW SHOWING */}
        <section className="py-12 md:py-16 bg-[#FAF7F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-8 border-b border-[#1A1715]/12">
              <div className="flex flex-wrap items-center gap-4">
                <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#1A1715] font-arizona-flare">
                  {content.nowShowingHeading || 'Now Showing'}
                </h2>
                <span className="h-7 w-px bg-[#1A1715]/15 hidden sm:block" aria-hidden="true" />
                <img
                  loading="lazy"
                  decoding="async"
                  src="/stores/qfx/qfx-light.png"
                  alt="QFX Cinemas"
                  className="h-9 sm:h-11 w-auto object-contain"
                />
              </div>

              <a
                href={QFX_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-link"
              >
                <span>Visit QFX Cinemas</span>
                <FaExternalLinkAlt className="w-3 h-3" />
              </a>
            </div>

            {loading && nowShowing.length === 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="space-y-3 animate-pulse">
                    <div className="aspect-[2/3] rounded-md bg-[#F1EBE1] border border-[#1A1715]/10" />
                    <div className="w-3/4 h-5 bg-[#F1EBE1] rounded" />
                    <div className="w-1/2 h-3.5 bg-[#F1EBE1] rounded" />
                  </div>
                ))}
              </div>
            ) : nowShowing.length === 0 ? (
              <div className="bg-white border border-[#1A1715]/12 rounded-md p-10 text-center space-y-4">
                <FaFilm className="w-8 h-8 text-[#801424]/70 mx-auto" />
                <p className="text-sm text-[#5C554E] max-w-md mx-auto">
                  Check current showtimes and reserve seats directly on the official QFX Cinemas website.
                </p>
                <a
                  href={QFX_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>Visit QFX Cinemas</span>
                  <FaExternalLinkAlt className="w-3 h-3" />
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
                {nowShowing.map((movie, index) => (
                  <motion.a
                    key={`${movie.id}-${index}`}
                    href={movie.bookingUrl || QFX_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
                    viewport={{ once: true }}
                    className="group block no-underline"
                  >
                    <div className="relative aspect-[2/3] rounded-md overflow-hidden bg-[#F1EBE1] border border-[#1A1715]/10">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={movie.posterUrl}
                        alt={movie.title}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      />
                    </div>

                    <div className="pt-3 space-y-1">
                      <h3 className="text-base sm:text-lg font-normal text-[#1A1715] group-hover:text-[#801424] transition-colors font-arizona-flare leading-snug line-clamp-2">
                        {movie.title}
                      </h3>
                      <p className="text-xs text-[#5C554E] truncate">
                        {[movie.language, movie.genre, movie.duration].filter(Boolean).join(' · ')}
                      </p>
                      <span className="inline-flex items-center gap-1.5 pt-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#801424]">
                        <span>{reserveLabel}</span>
                        <FaExternalLinkAlt className="w-2.5 h-2.5" />
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 2: SMALL QFX DETAILS & LINK */}
        <section className="py-12 md:py-16 bg-[#FAF7F2] border-t border-[#1A1715]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <PageCtaBanner
              heading={
                <img
                  loading="lazy"
                  decoding="async"
                  src="/stores/qfx/qfx-dark.png"
                  alt="QFX Cinemas"
                  className="h-12 sm:h-14 w-auto object-contain"
                />
              }
              text="Located on the top floor of Pokhara Trade Mall. View full showtimes and book tickets on the official QFX website."
              meta={
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs text-[#FAF7F2]/75">
                  <span className="inline-flex items-center gap-1.5">
                    <FaMapMarkerAlt className="w-3 h-3 text-[#D4AF72]" />
                    <span>{locationText}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FaClock className="w-3 h-3 text-[#D4AF72]" />
                    <span>{hoursText}</span>
                  </span>
                  <a
                    href={`tel:${phoneText.replace(/[^\d+]/g, '')}`}
                    className="inline-flex items-center gap-1.5 text-[#FAF7F2] hover:text-[#D4AF72] font-medium transition-colors"
                  >
                    <FaPhoneAlt className="w-3 h-3 text-[#D4AF72]" />
                    <span>{phoneText}</span>
                  </a>
                </div>
              }
              actions={
                <>
                  <a
                    href={QFX_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>Visit QFX Cinemas</span>
                    <FaExternalLinkAlt className="w-3 h-3" />
                  </a>
                  <CmsLink href="/mall-map" className="btn-dark">
                    <FaMapMarkerAlt className="w-3.5 h-3.5 text-[#D4AF72]" />
                    <span>Mall Map</span>
                  </CmsLink>
                </>
              }
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
