import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  FaFilm,
  FaTicketAlt,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaSearch,
  FaExternalLinkAlt,
  FaArrowRight,
  FaSpinner,
} from 'react-icons/fa';
import NavigationBar from '../app/components/NavigationBar';
import Footer from '../app/components/Footer';
import { useBlock } from '../content/block';
import { CmsLink } from '../content/CmsLink';
import { CmsIcon } from '../content/icons';
import { qfxPageBlock } from '../content/blocks/pages';
import { fetchQfxMoviesWithCache, getCachedQfxMovies, type ParsedQfxMovie } from '../services/qfxService';

const serif = { fontFamily: "'Arizona Flare', 'Times New Roman', serif" };

export type QfxMovieItem = ParsedQfxMovie;

export default function QfxPage() {
  const content = useBlock(qfxPageBlock);
  
  // Synchronously initialize from 1-day cache if available
  const [movies, setMovies] = useState<QfxMovieItem[]>(() => {
    const cached = getCachedQfxMovies();
    return cached && cached.length > 0 ? cached : [];
  });
  const [loading, setLoading] = useState<boolean>(() => movies.length === 0);
  const [activeTab, setActiveTab] = useState<'all' | 'running' | 'upcoming'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');

  // Fetch live running & upcoming movie data directly from QFX public API with 1-day cache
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
    return () => { cancelled = true; };
  }, []);

  // Filtered lists
  const runningMovies = useMemo(() => movies.filter((m) => !m.isUpcoming), [movies]);
  const upcomingMovies = useMemo(() => movies.filter((m) => m.isUpcoming), [movies]);

  const languages = useMemo(() => {
    const set = new Set<string>();
    movies.forEach((m) => {
      m.language.split('/').forEach((l) => set.add(l.trim()));
    });
    return Array.from(set).filter(Boolean);
  }, [movies]);

  const displayedMovies = useMemo(() => {
    let list = movies;
    if (activeTab === 'running') {
      list = runningMovies;
    } else if (activeTab === 'upcoming') {
      list = upcomingMovies;
    }

    if (selectedLanguage !== 'all') {
      list = list.filter((m) => m.language.toLowerCase().includes(selectedLanguage.toLowerCase()));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.genre.toLowerCase().includes(q) ||
          m.language.toLowerCase().includes(q) ||
          m.synopsis.toLowerCase().includes(q)
      );
    }

    return list;
  }, [movies, activeTab, selectedLanguage, searchQuery, runningMovies, upcomingMovies]);

  return (
    <div className="min-h-screen bg-[#121010] text-[#FAF7F2] flex flex-col selection:bg-[#801424] selection:text-white" style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}>
      {/* Navigation (dark theme for seamless cinema experience) */}
      <NavigationBar variant="dark" />

      {/* Hero Header */}
      <div className="relative overflow-hidden bg-[#161312] border-b border-white/10 pt-8 pb-10 md:pt-14 md:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Page Title */}
          <h1
            className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-[-0.02em] text-[#FAF7F2] mb-4"
            style={serif}
          >
            {content.title || 'QFX Cinemas'}
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-[#FAF7F2]/75 text-sm sm:text-base md:text-lg leading-relaxed">
            {content.subtitle}
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14 space-y-12">
        
        {/* Filter / Search Bar & Tabs */}
        <div className="bg-[#1B1817] border border-white/10 p-4 sm:p-6 rounded-md space-y-4">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            
            {/* Tab Buttons */}
            <div className="flex items-center bg-[#121010] p-1 rounded-md border border-white/10 overflow-x-auto">
              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                  activeTab === 'all'
                    ? 'bg-[#801424] text-[#FAF7F2]'
                    : 'text-[#FAF7F2]/65 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>All Movies</span>
                <span className="text-[10px] px-2 py-0.5 rounded-sm bg-black/40 text-[#FAF7F2] font-bold">
                  {movies.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('running')}
                className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                  activeTab === 'running'
                    ? 'bg-[#801424] text-[#FAF7F2]'
                    : 'text-[#FAF7F2]/65 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Now Showing</span>
                <span className="text-[10px] px-2 py-0.5 rounded-sm bg-black/40 text-[#FAF7F2] font-bold">
                  {runningMovies.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('upcoming')}
                className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                  activeTab === 'upcoming'
                    ? 'bg-[#801424] text-[#FAF7F2]'
                    : 'text-[#FAF7F2]/65 hover:text-white hover:bg-white/5'
                }`}
              >
                <FaCalendarAlt className="w-3 h-3 text-[#D4AF72]" />
                <span>Upcoming</span>
                <span className="text-[10px] px-2 py-0.5 rounded-sm bg-black/40 text-[#FAF7F2] font-bold">
                  {upcomingMovies.length}
                </span>
              </button>
            </div>

            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/45 w-3.5 h-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search movies by title, genre, language..."
                className="w-full pl-10 pr-14 py-2.5 bg-[#121010] border border-white/12 rounded-md text-xs sm:text-sm text-[#FAF7F2] placeholder-white/40 focus:outline-none focus:border-[#D4AF72] focus:ring-1 focus:ring-[#D4AF72] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-white/60 hover:text-white px-2 py-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Language filter pills */}
          {languages.length > 0 && (
            <div className="flex items-center gap-2 pt-3 border-t border-white/10 overflow-x-auto text-xs pb-1">
              <span className="text-white/55 font-medium whitespace-nowrap mr-1">Language:</span>
              <button
                type="button"
                onClick={() => setSelectedLanguage('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                  selectedLanguage === 'all'
                    ? 'bg-[#FAF7F2] text-[#121010] font-bold'
                    : 'bg-white/8 text-white/80 hover:bg-white/15'
                }`}
              >
                All Languages
              </button>
              {languages.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setSelectedLanguage(lang)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                    selectedLanguage.toLowerCase() === lang.toLowerCase()
                      ? 'bg-[#FAF7F2] text-[#121010] font-bold'
                      : 'bg-white/8 text-white/80 hover:bg-white/15'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Section Heading Banner */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.015em] text-[#FAF7F2]" style={serif}>
              {activeTab === 'running'
                ? content.nowShowingHeading || 'Now Showing in Pokhara'
                : activeTab === 'upcoming'
                ? content.upcomingHeading || 'Upcoming & Next Change'
                : 'All QFX Theatrical Releases'}
            </h2>
            <p className="text-xs sm:text-sm text-white/65 mt-1">
              {activeTab === 'running'
                ? content.nowShowingSub || 'Currently running at Pokhara Trade Mall. Select any movie to book directly on QFX.'
                : activeTab === 'upcoming'
                ? content.upcomingSub || 'Arriving soon to QFX Cinemas Pokhara Trade Mall. Advance booking on QFX.'
                : 'Browse all active theatrical releases and upcoming blockbusters.'}
            </p>
          </div>

          <div className="text-xs font-semibold text-white/75 bg-[#1B1817] border border-white/10 px-3.5 py-1.5 rounded-md flex items-center gap-2">
            {loading && <FaSpinner className="w-3 h-3 animate-spin text-[#D4AF72]" />}
            <span>Showing <strong className="text-white font-bold">{displayedMovies.length}</strong> movies</span>
          </div>
        </div>

        {/* VERTICAL MOVIE LISTINGS (Loading Skeleton vs List) */}
        {loading && movies.length === 0 ? (
          <div className="space-y-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-[#1B1817] border border-white/10 rounded-md overflow-hidden animate-pulse grid grid-cols-1 md:grid-cols-12 min-h-[360px]"
              >
                <div className="md:col-span-4 lg:col-span-3 bg-[#121010] min-h-[320px]" />
                <div className="md:col-span-8 lg:col-span-9 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="w-24 h-5 bg-white/10 rounded-sm" />
                    <div className="w-3/4 h-8 bg-white/10 rounded-sm" />
                    <div className="w-full h-16 bg-white/5 rounded-sm" />
                  </div>
                  <div className="w-40 h-11 bg-white/10 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        ) : displayedMovies.length === 0 ? (
          <div className="bg-[#1B1817] border border-white/10 rounded-md p-12 text-center space-y-4">
            <FaFilm className="w-10 h-10 text-white/40 mx-auto" />
            <h3 className="text-xl font-normal text-white" style={serif}>No movies found</h3>
            <p className="text-sm text-white/65 max-w-md mx-auto">
              We couldn’t find any movies matching your current search or filter criteria. Try adjusting the search query or selecting &ldquo;All Movies&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('all');
                setSearchQuery('');
                setSelectedLanguage('all');
              }}
              className="btn-primary mt-2"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {displayedMovies.map((movie, index) => (
              <motion.article
                key={`${movie.id}-${index}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25), ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true }}
                className="bg-[#1B1817] border border-white/10 hover:border-[#D4AF72]/40 rounded-md overflow-hidden transition-colors group grid grid-cols-1 md:grid-cols-12"
              >
                {/* Movie Poster (Left Column, natural aspect without cluttered badges) */}
                <div className="md:col-span-4 lg:col-span-3 relative bg-[#121010] overflow-hidden flex-shrink-0 aspect-[2/3] md:aspect-auto md:min-h-[340px]">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                  {movie.format && (
                    <div className="absolute top-3 left-3 z-10">
                      <span className="inline-flex items-center text-[10px] font-semibold text-[#FAF7F2] bg-[#121010]/85 backdrop-blur-xs px-2.5 py-1 rounded-sm border border-white/15 uppercase tracking-[0.12em]">
                        {movie.format}
                      </span>
                    </div>
                  )}
                </div>

                {/* Movie Details (Right Column) */}
                <div className="md:col-span-8 lg:col-span-9 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    {/* Meta Row: Status, Language, Genre & Rating */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      {!movie.isUpcoming ? (
                        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-emerald-300 bg-emerald-950/70 border border-emerald-500/30 px-2.5 py-0.5 rounded-sm uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Now Showing
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-[#D4AF72] bg-[#D4AF72]/15 border border-[#D4AF72]/35 px-2.5 py-0.5 rounded-sm uppercase tracking-wider">
                          <FaCalendarAlt className="w-2.5 h-2.5" />
                          Coming Soon
                        </span>
                      )}
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#F6C4CC] bg-[#801424]/45 border border-[#D66A7B]/40 px-2.5 py-0.5 rounded-sm">
                        {movie.language}
                      </span>
                      <span className="text-xs font-medium text-white/70 uppercase tracking-wider">
                        {movie.genre} · {movie.rating} · {movie.duration}
                      </span>
                      {movie.releaseDate && (
                        <span className="text-xs text-white/50 ml-auto hidden sm:inline-block">
                          Release: {movie.releaseDate}
                        </span>
                      )}
                    </div>

                    {/* Movie Title */}
                    <h3
                      className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#FAF7F2] tracking-[-0.015em] leading-tight group-hover:text-white transition-colors"
                      style={serif}
                    >
                      {movie.title}
                    </h3>

                    {/* Synopsis / Plot */}
                    {movie.synopsis && (
                      <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                        {movie.synopsis}
                      </p>
                    )}

                    {/* Cast & Director (if available) */}
                    {(movie.director || movie.cast) && (
                      <div className="text-xs text-white/65 space-y-1 pt-1">
                        {movie.director && <div><span className="text-white/45 font-medium">Director:</span> {movie.director}</div>}
                        {movie.cast && <div><span className="text-white/45 font-medium">Cast:</span> {movie.cast}</div>}
                      </div>
                    )}
                  </div>

                  {/* Bottom Action CTAs */}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4 justify-between">
                    <div className="flex flex-wrap items-center gap-3">
                      {/* Direct Movie Booking Link */}
                      <a
                        href={movie.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary group/btn"
                      >
                        <FaTicketAlt className="w-3.5 h-3.5" />
                        <span>{content.reserveLabel || 'Reserve Seats'}</span>
                        <FaExternalLinkAlt className="w-3 h-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </a>

                      {/* Direct QFX Portal / Mall Map */}
                      <CmsLink
                        href="/mall-map"
                        className="btn-dark"
                      >
                        <FaMapMarkerAlt className="w-3 h-3 text-[#D4AF72]" />
                        <span>Mall Map</span>
                      </CmsLink>
                    </div>

                    {/* Phone inquiries */}
                    <div className="text-xs text-white/65 flex items-center gap-2">
                      <FaPhoneAlt className="w-3 h-3 text-[#D4AF72]" />
                      <span>Box Office: </span>
                      <a href="tel:+97761525500" className="text-[#FAF7F2] hover:text-[#D4AF72] font-semibold">
                        +977 61-525500
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* CINEPLEX VIP EXPERIENCE HIGHLIGHTS */}
        <section className="bg-[#1B1817] border border-white/10 rounded-md p-6 sm:p-10 md:p-12 space-y-8">
          <div className="max-w-2xl space-y-2 border-b border-white/10 pb-5">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#FAF7F2] tracking-[-0.015em]" style={serif}>
              {content.vipHeading || 'Inside QFX'}
            </h2>
            {content.vipSub && (
              <p className="text-xs sm:text-sm text-white/70">
                {content.vipSub}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {(content.vipFeatures || []).map((feat, idx) => (
              <div
                key={idx}
                className="bg-[#121010] border border-white/10 p-6 rounded-md space-y-3 hover:border-[#D4AF72]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-md bg-[#801424]/25 border border-[#801424]/50 flex items-center justify-center text-[#F6C4CC]">
                  <CmsIcon name={feat.icon} fallback="tv" className="w-5 h-5" />
                </div>
                <h3 className="text-base font-normal text-[#FAF7F2]" style={serif}>
                  {feat.title}
                </h3>
                <p className="text-xs text-white/65 leading-relaxed">
                  {feat.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PRIVATE SCREENINGS & CORPORATE SHOWCASES */}
        {!content.privateBookingHidden && (
          <section className="relative overflow-hidden bg-[#1E1916] text-[#FAF7F2] rounded-md p-6 sm:p-10 md:p-12 border border-[#A6844E]/25">
            <div className="max-w-3xl space-y-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-[-0.015em] leading-tight" style={serif}>
                {content.privateBookingHeading}
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                {content.privateBookingText}
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <CmsLink
                  href={content.privateBookingHref || '/contact'}
                  className="btn-primary"
                >
                  <span>{content.privateBookingLabel}</span>
                  <FaArrowRight className="w-3.5 h-3.5" />
                </CmsLink>

                <a
                  href={`tel:${(content.privateBookingPhone || '+97761525500').replace(/[^\d+]/g, '')}`}
                  className="btn-dark"
                >
                  <FaPhoneAlt className="w-3.5 h-3.5 text-[#D4AF72]" />
                  <span>Call Box Office ({content.privateBookingPhone || '+977 61-525500'})</span>
                </a>
              </div>
            </div>
          </section>
        )}

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
