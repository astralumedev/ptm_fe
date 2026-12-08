import { useState, useEffect, useMemo } from 'react';
import { StoreVisual } from '@/app/components/StoreVisual';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaMapMarkerAlt,
  FaClock,
  FaPhoneAlt,
  FaArrowRight,
  FaCheckCircle,
  FaSpinner,
} from 'react-icons/fa';
import NavigationBar from '../app/components/NavigationBar';
import PageHeader from '../app/components/PageHeader';
import Footer from '../app/components/Footer';
import api from '../services/api';
import { Store } from '../data/models/Store';
import { useBlock } from '../content/block';
import { useCategories } from '../content/blocks/categories';
import { dinePageBlock, inCategory, fill } from '../content/blocks/directory';
import { CmsIcon } from '../content/icons';
import { CmsLink } from '../content/CmsLink';

export default function DinePage() {
  const t = useBlock(dinePageBlock);
  const INITIAL_PAGE_SIZE = Number(t.initialCount) > 0 ? Number(t.initialCount) : 6;
  const PAGE_SIZE_INCREMENT = Number(t.loadMoreCount) > 0 ? Number(t.loadMoreCount) : 4;
  const { bySector, find } = useCategories();
  const [diningStores, setDiningStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_PAGE_SIZE);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  useEffect(() => {
    const fetchDining = async () => {
      try {
        setLoading(true);
        const response = await api.getStores({
          filter: { status: 'published', type: 'eatery' },
        });
        setDiningStores(response.data || []);
      } catch (err) {
        console.error('Error loading dining stores:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDining();
  }, []);

  const featuredSpots = useMemo(() => {
    return diningStores.filter((s) => Boolean(s.featured));
  }, [diningStores]);

  const filteredStores = useMemo(() => {
    if (activeCategory === 'all') return diningStores;
    const cat = find(activeCategory);
    return diningStores.filter(
      (s) => (cat && inCategory(s, cat, find)) || s.tags?.some((tag) => tag.toLowerCase().includes(activeCategory))
    );
  }, [diningStores, activeCategory, find]);

  // Filter buttons: dining categories that currently have at least one eatery.
  const dineCategories = useMemo(
    () => [
      { id: 'all', name: t.allLabel, icon: 'utensils' },
      ...bySector('dine')
        .filter((cat) => diningStores.some((s) => inCategory(s, cat, find)))
        .map((cat) => ({ id: cat.slug, name: cat.name, icon: cat.icon })),
    ],
    [bySector, diningStores, find, t.allLabel]
  );

  const displayedStores = useMemo(() => {
    return filteredStores.slice(0, visibleCount);
  }, [filteredStores, visibleCount]);

  const hasMore = visibleCount < filteredStores.length;

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + PAGE_SIZE_INCREMENT);
      setIsLoadingMore(false);
    }, 400);
  };

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setVisibleCount(INITIAL_PAGE_SIZE);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A1715] flex flex-col" style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}>
      {/* Navigation */}
      <NavigationBar />

      {/* Hero Header */}
      <PageHeader
        title={t.title}
        subtitle={t.subtitle}
        badge={t.badge}
        breadcrumbs={[
          { label: t.breadcrumb },
        ]}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 space-y-14 md:space-y-20">

        {/* ========================================================================= */}
        {/* SECTION 1: FEATURED DINING SPOTS (5-8 HIGHLIGHTS) */}
        {/* ========================================================================= */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#1A1715]/12">
            <div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#1A1715] tracking-[-0.015em]"
                style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
              >
                {t.featuredHeading}
              </h2>
            </div>
          </div>

          {loading ? (
            <div className="py-16 flex justify-center items-center">
              <div className="w-10 h-10 border-4 border-[#801424] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="m-rail grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ ['--rail-pad' as string]: '16px' }}>
              {featuredSpots.slice(0, 6).map((store, index) => (
                <motion.div
                  key={store.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <Link
                    to={`/shops/details/${store.slug}`}
                    className="group bg-white rounded-md border border-[#1A1715]/12 hover:border-[#801424]/40 transition-colors overflow-hidden flex flex-col justify-between h-full cursor-pointer !no-underline text-inherit block"
                  >
                    <div className="relative h-52 w-full overflow-hidden bg-[#E6DDD0]">
                      <StoreVisual src={store.cover?.data?.full_url} alt={store.name} category={store.categorySlug || store.category} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="text-[11px] uppercase tracking-[0.12em] text-[#5C554E] font-medium flex flex-wrap items-center gap-x-2 mb-2.5">
                          <span className="text-[#801424] font-semibold">{store.floor || t.fallbackFloor}</span>
                          <span aria-hidden="true">·</span>
                          <span>{store.category || t.fallbackCategory}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#A6844E] font-semibold inline-flex items-center gap-1">
                            <FaCheckCircle className="w-2.5 h-2.5" />
                            {t.featuredBadge}
                          </span>
                        </div>

                        <div className="flex items-start gap-3 mb-2">
                          <div className="w-11 h-11 rounded-md overflow-hidden border border-[#1A1715]/12 bg-white flex-shrink-0">
                            <StoreVisual variant="logo" src={store.logo?.data?.full_url} alt={`${store.name} logo`} category={store.categorySlug || store.category} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3
                              className="text-lg font-normal text-[#1A1715] group-hover:text-[#801424] transition-colors leading-snug"
                              style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                            >
                              {store.name}
                            </h3>
                            {store.unitNumber && (
                              <p className="text-[11px] text-[#5C554E] font-medium">Unit {store.unitNumber}</p>
                            )}
                          </div>
                        </div>

                        {store.subtitle && (
                          <p className="text-xs text-[#5C554E] line-clamp-2 leading-relaxed mt-1">{store.subtitle}</p>
                        )}
                      </div>

                      <div className="pt-3 border-t border-[#1A1715]/10 flex items-center justify-between text-xs">
                        {store.operation_hours && (
                          <div className="flex items-center text-[11px] text-[#5C554E] gap-1">
                            <FaClock className="w-3 h-3 text-[#801424]" />
                            <span>{store.operation_hours.split(';')[0]}</span>
                          </div>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#801424] ml-auto">
                          <span>{t.featuredCta}</span>
                          <FaArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* ========================================================================= */}
        {/* SECTION 2: ALL RESTAURANTS & CAFES WITH PAGINATED "LOAD MORE" */}
        {/* ========================================================================= */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#1A1715]/12">
            <div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#1A1715] tracking-[-0.015em]"
                style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
              >
                {t.directoryHeading}
              </h2>
            </div>
            <span className="text-xs sm:text-sm text-[#5C554E] font-medium">
              {fill(t.showingText, { shown: displayedStores.length, total: filteredStores.length })}
            </span>
          </div>

          {/* Category Filter Switcher */}
          <div className="m-chips flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {dineCategories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#801424] text-[#FAF7F2]'
                      : 'bg-white text-[#3D3833] hover:bg-[#F1EBE1] border border-[#1A1715]/12'
                  }`}
                >
                  <span><CmsIcon name={cat.icon} className="w-3.5 h-3.5" /></span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Dining Cards Grid (stacks vertically on phones so Load More reveals new cards below) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedStores.map((store, index) => (
              <motion.div
                key={store.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <div className="group relative bg-white rounded-md border border-[#1A1715]/12 hover:border-[#801424]/40 transition-colors overflow-hidden flex flex-col justify-between h-full">
                  <div className="relative h-48 w-full overflow-hidden bg-[#E6DDD0]">
                    <StoreVisual src={store.cover?.data?.full_url} alt={store.name} category={store.categorySlug || store.category} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.12em] text-[#5C554E] font-medium flex flex-wrap items-center gap-x-2 mb-2.5">
                        <span className="text-[#801424] font-semibold">{store.floor || t.fallbackFloor}</span>
                        <span aria-hidden="true">·</span>
                        <span>{store.category || t.fallbackCategory}</span>
                      </div>

                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-11 h-11 rounded-md overflow-hidden border border-[#1A1715]/12 bg-white flex-shrink-0">
                          <StoreVisual variant="logo" src={store.logo?.data?.full_url} alt={`${store.name} logo`} category={store.categorySlug || store.category} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3
                            className="text-lg font-normal text-[#1A1715] group-hover:text-[#801424] transition-colors leading-snug"
                            style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                          >
                            <Link
                              to={`/shops/details/${store.slug}`}
                              className="after:absolute after:inset-0 focus:outline-none !no-underline"
                            >
                              {store.name}
                            </Link>
                          </h3>
                          {store.unitNumber && (
                            <p className="text-[11px] text-[#5C554E] font-medium">Unit {store.unitNumber}</p>
                          )}
                        </div>
                      </div>

                      {store.subtitle && (
                        <p className="text-xs text-[#5C554E] line-clamp-2 leading-relaxed mt-1">{store.subtitle}</p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#1A1715]/10 flex items-center justify-between text-xs">
                      {store.operation_hours ? (
                        <div className="flex items-center text-[11px] text-[#5C554E] gap-1">
                          <FaClock className="w-3 h-3 text-[#801424]" />
                          <span>{store.operation_hours.split(';')[0]}</span>
                        </div>
                      ) : (
                        <div className="flex items-center text-[11px] text-[#5C554E] gap-1">
                          <FaMapMarkerAlt className="w-3 h-3 text-[#801424]" />
                          <span>{t.fallbackLocation}</span>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        {store.contact_number && (
                          <a
                            href={`tel:${store.contact_number}`}
                            className="relative z-10 w-10 h-10 -my-2 flex items-center justify-center rounded-md text-[#5C554E] hover:text-[#801424] hover:bg-[#F1EBE1] transition-colors"
                            aria-label={`Call ${store.name}`}
                            title={`Call ${store.name}`}
                          >
                            <FaPhoneAlt className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#801424]">
                          <span>{t.detailsLabel}</span>
                          <FaArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {!loading && filteredStores.length === 0 && t.emptyText && (
            <p className="text-sm text-[#5C554E] text-center py-8">{t.emptyText}</p>
          )}

          {/* Paginated "Load More" Button */}
          {hasMore && (
            <div className="pt-6 flex justify-center">
              <button
                type="button"
                onClick={handleLoadMore}
                disabled={isLoadingMore}
                className="btn-secondary"
              >
                {isLoadingMore ? (
                  <>
                    <FaSpinner className="w-3.5 h-3.5 animate-spin text-[#801424]" />
                    <span>{t.loadingMoreLabel}</span>
                  </>
                ) : (
                  <>
                    <span>{fill(t.loadMoreLabel, { count: filteredStores.length - visibleCount })}</span>
                    <FaArrowRight className="w-3 h-3" />
                  </>
                )}
              </button>
            </div>
          )}
        </section>

        {/* ========================================================================= */}
        {/* SECTION 3: CULINARY EXPERIENCE & GATHERINGS SPOTLIGHT */}
        {/* ========================================================================= */}
        <section className="bg-[#1E1916] text-[#FAF7F2] rounded-md p-8 sm:p-10 md:p-12 border border-[#A6844E]/25">
          <div className="max-w-3xl space-y-4">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-[-0.015em] leading-tight"
              style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
            >
              {t.spotlightHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#FAF7F2]/80 leading-relaxed">
              {t.spotlightText}
            </p>
            <div className="pt-4 flex flex-wrap items-center gap-4">
              {t.spotlightPrimaryLabel && (
                <CmsLink href={t.spotlightPrimaryUrl} className="btn-primary">
                  <span>{t.spotlightPrimaryLabel}</span>
                  <FaArrowRight className="w-3 h-3" />
                </CmsLink>
              )}
              {t.spotlightSecondaryLabel && (
                <CmsLink href={t.spotlightSecondaryUrl} className="btn-dark">
                  <span>{t.spotlightSecondaryLabel}</span>
                </CmsLink>
              )}
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
