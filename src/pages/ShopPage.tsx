import { useState, useEffect, useMemo } from 'react';
import { StoreVisual } from '@/app/components/StoreVisual';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaClock, FaArrowRight, FaSearch, FaCompass } from 'react-icons/fa';
import NavigationBar from '../app/components/NavigationBar';
import PageHeader from '../app/components/PageHeader';
import Footer from '../app/components/Footer';
import api from '../services/api';
import { Store } from '../data/models/Store';
import { useBlock } from '../content/block';
import { useCategories } from '../content/blocks/categories';
import { shopPageBlock, inCategory, fill } from '../content/blocks/directory';
import { CmsIcon } from '../content/icons';
import { CmsLink } from '../content/CmsLink';

export default function ShopPage() {
  const t = useBlock(shopPageBlock);
  const { bySector, find } = useCategories();
  const [retailStores, setRetailStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const featuredStores = useMemo(() => retailStores.filter((s) => Boolean(s.featured)), [retailStores]);

  useEffect(() => {
    const fetchStores = async () => {
      try {
        setLoading(true);
        const response = await api.getStores({
          filter: { status: 'published', type: 'retail' },
        });
        setRetailStores(response.data || []);
      } catch (err) {
        console.error('Error fetching featured shop stores:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStores();
  }, []);

  const retailCategories = useMemo(
    () =>
      bySector('retail')
        .map((cat) => ({ cat, storeCount: retailStores.filter((st) => inCategory(st, cat, find)).length }))
        .filter((c) => c.storeCount > 0),
    [bySector, retailStores, find]
  );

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
        {/* SECTION 1: FEATURED SHOPS & BRANDS (5-10 CURATED STORES) */}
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
            <CmsLink href={t.featuredLinkUrl} className="btn-link">
              <span>{t.featuredLinkLabel}</span>
              <FaArrowRight className="w-3 h-3" />
            </CmsLink>
          </div>

          {loading ? (
            <div className="py-16 flex justify-center items-center">
              <div className="w-10 h-10 border-4 border-[#801424] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : featuredStores.length === 0 ? (
            t.featuredEmpty ? <p className="text-sm text-[#5C554E] text-center py-8">{t.featuredEmpty}</p> : null
          ) : (
            <div className="m-rail grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" style={{ ['--rail-pad' as string]: '16px' }}>
              {featuredStores.slice(0, 8).map((store, index) => (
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
                    {/* Image Cover */}
                    <div className="relative h-48 w-full overflow-hidden bg-[#E6DDD0]">
                      <StoreVisual src={store.cover?.data?.full_url} alt={store.name} category={store.categorySlug || store.category} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="text-[11px] uppercase tracking-[0.12em] text-[#5C554E] font-medium flex flex-wrap items-center gap-x-2 mb-2.5">
                          <span className="text-[#801424] font-semibold">{store.floor || t.fallbackFloor}</span>
                          <span aria-hidden="true">·</span>
                          <span>{store.category || store.type}</span>
                        </div>

                        {/* Logo + Store Title */}
                        <div className="flex items-start gap-3 mb-2">
                          <div className="w-10 h-10 rounded-md overflow-hidden border border-[#1A1715]/12 bg-white flex-shrink-0">
                            <StoreVisual variant="logo" src={store.logo?.data?.full_url} alt={`${store.name} logo`} category={store.categorySlug || store.category} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3
                              className="text-base font-normal text-[#1A1715] group-hover:text-[#801424] transition-colors leading-snug"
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
                          <p className="text-xs text-[#5C554E] line-clamp-2 leading-relaxed mt-1">
                            {store.subtitle}
                          </p>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="pt-3 border-t border-[#1A1715]/10 flex items-center justify-between text-xs">
                        {store.operation_hours && (
                          <div className="flex items-center text-[11px] text-[#5C554E] gap-1">
                            <FaClock className="w-3 h-3 text-[#801424]" />
                            <span>{store.operation_hours.split(';')[0]}</span>
                          </div>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#801424] ml-auto">
                          <span>{t.exploreLabel}</span>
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
        {/* SECTION 2: ICON-BASED CATEGORY SELECTION */}
        {/* ========================================================================= */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#1A1715]/12">
            <div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#1A1715] tracking-[-0.015em]"
                style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
              >
                {t.categoriesHeading}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5C554E] leading-relaxed max-w-md">
              {t.categoriesIntro}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            {retailCategories.map(({ cat, storeCount }, index) => (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <Link
                  to={`/shops/directory?category=${encodeURIComponent(cat.slug)}`}
                  className="group bg-white rounded-md border border-[#1A1715]/12 hover:border-[#801424]/45 transition-colors p-5 sm:p-6 flex flex-col items-start text-left justify-between h-full no-underline cursor-pointer"
                >
                  <div className="w-full">
                    <div className="w-11 h-11 rounded-md bg-[#F1EBE1] text-[#801424] group-hover:bg-[#801424] group-hover:text-[#FAF7F2] transition-colors flex items-center justify-center mb-4">
                      <CmsIcon name={cat.icon} className="w-5 h-5" />
                    </div>

                    <h3
                      className="text-base sm:text-lg font-normal text-[#1A1715] group-hover:text-[#801424] transition-colors leading-tight mb-1"
                      style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                    >
                      {cat.shortName || cat.name}
                    </h3>

                    <p className="text-xs text-[#5C554E] line-clamp-1">
                      {cat.subtitle}
                    </p>
                  </div>

                  <div className="pt-3 mt-4 border-t border-[#1A1715]/10 w-full flex items-center justify-between text-[11px] font-semibold text-[#5C554E] group-hover:text-[#801424] transition-colors">
                    <span>{fill(t.outletsLabel, { count: storeCount })}</span>
                    <FaArrowRight className="w-2.5 h-2.5 group-hover:translate-x-1 transition-transform text-[#801424]" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 3: JUMP TO SEARCH DIRECTORY BANNER */}
        {/* ========================================================================= */}
        <section className="bg-[#1E1916] text-[#FAF7F2] rounded-md p-8 sm:p-10 md:p-12 border border-[#A6844E]/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#FAF7F2] leading-tight tracking-[-0.015em]"
              style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
            >
              {t.bannerHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#FAF7F2]/80 leading-relaxed max-w-2xl">
              {t.bannerText}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
            {t.bannerPrimaryLabel && (
              <CmsLink href={t.bannerPrimaryUrl} className="btn-primary">
                <FaSearch className="w-3.5 h-3.5" />
                <span>{t.bannerPrimaryLabel}</span>
              </CmsLink>
            )}
            {t.bannerSecondaryLabel && (
              <CmsLink href={t.bannerSecondaryUrl} className="btn-dark">
                <FaCompass className="w-3.5 h-3.5 text-[#D4AF72]" />
                <span>{t.bannerSecondaryLabel}</span>
              </CmsLink>
            )}
          </div>
        </section>

      </main>

      {/* Universal Footer */}
      <Footer />
    </div>
  );
}
