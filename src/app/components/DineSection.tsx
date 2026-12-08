import { useState } from 'react';
import { useBlock } from '@/content/block';
import { StoreVisual } from '@/app/components/StoreVisual';
import { CmsLink } from '@/content/CmsLink';
import { homeDiningBlock, useStoreCards } from '@/content/blocks/home';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

export default function DineSection() {
  const content = useBlock(homeDiningBlock);
  const cards = useStoreCards(content.items, 'eatery');
  const [activeIndex, setActiveIndex] = useState(0);

  if (content.show === false || cards.length === 0) return null;

  const spots = cards.slice(0, 6);
  const activeSpot = spots[activeIndex] || spots[0];

  return (
    <section className="w-full py-16 md:py-24 bg-[#F1EBE1] border-y border-[#1A1715]/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 mb-10 md:mb-12 border-b border-[#1A1715]/12 gap-5">
          <div className="max-w-2xl">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1715] tracking-[-0.02em] leading-[1.08]"
              style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
            >
              {content.title}
            </h2>
            {content.intro && (
              <p
                className="text-[#5C554E] text-sm md:text-base leading-relaxed mt-3 max-w-xl"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
              >
                {content.intro}
              </p>
            )}
          </div>

          <div className="flex-shrink-0">
            <CmsLink href={content.seeAllLink} className="btn-link">
              <span>{content.seeAllLabel}</span>
              <FaArrowRight className="w-3 h-3" />
            </CmsLink>
          </div>
        </div>

        {/* Desktop: Interactive Split Index (Photo + Editorial Ledger) */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left: Featured Preview Photo */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <CmsLink
              href={activeSpot.href}
              className="group block w-full cursor-pointer !no-underline"
              style={{ textDecoration: 'none' }}
            >
              <motion.div
                key={activeSpot.key}
                initial={{ opacity: 0.45 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full aspect-[4/3] rounded-md overflow-hidden bg-[#E6DDD0] border border-[#1A1715]/10"
              >
                <StoreVisual
                  src={activeSpot.imageUrl}
                  alt={activeSpot.name}
                  category={activeSpot.categorySlug}
                  className="object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
              </motion.div>

              <div
                className="pt-4 flex items-baseline justify-between gap-4"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
              >
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#5C554E] font-medium flex items-center gap-2">
                    {activeSpot.floor && <span className="text-[#801424] font-semibold">{activeSpot.floor}</span>}
                    {activeSpot.floor && activeSpot.category && <span aria-hidden="true">·</span>}
                    {activeSpot.category && <span>{activeSpot.category}</span>}
                  </div>
                  <h3
                    className="mt-1 text-2xl font-normal text-[#1A1715] group-hover:text-[#801424] transition-colors truncate"
                    style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                  >
                    {activeSpot.name}
                  </h3>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#801424] flex-shrink-0">
                  <span>Explore</span>
                  <FaArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </CmsLink>
          </div>

          {/* Right: Hairline-Divided Venue Ledger */}
          <div
            className="lg:col-span-6 border-t border-b border-[#1A1715]/14 divide-y divide-[#1A1715]/12"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
          >
            {spots.map((spot, index) => {
              const isActive = index === activeIndex;
              const meta = [spot.floor, spot.category].filter(Boolean).join(' · ');
              return (
                <CmsLink
                  key={spot.key}
                  href={spot.href}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className={`group flex items-center justify-between gap-6 py-5 px-4 transition-colors no-underline ${
                    isActive ? 'bg-[#FAF7F2]/85' : 'hover:bg-[#FAF7F2]/50'
                  }`}
                >
                  <div className="min-w-0">
                    <h3
                      className={`text-xl xl:text-2xl font-normal leading-snug transition-colors ${
                        isActive ? 'text-[#801424]' : 'text-[#1A1715] group-hover:text-[#801424]'
                      }`}
                      style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                    >
                      {spot.name}
                    </h3>
                    {meta && (
                      <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#5C554E] truncate">
                        {meta}
                      </p>
                    )}
                  </div>

                  <FaArrowRight
                    className={`w-3.5 h-3.5 flex-shrink-0 transition-all ${
                      isActive
                        ? 'text-[#801424] translate-x-0.5'
                        : 'text-[#5C554E] group-hover:text-[#801424] group-hover:translate-x-0.5'
                    }`}
                    aria-hidden="true"
                  />
                </CmsLink>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet: Swipeable Unboxed Photo Rail */}
        <div
          className="lg:hidden m-rail grid grid-cols-1 sm:grid-cols-2 gap-6"
          style={{ ['--rail-pad' as string]: '16px' }}
        >
          {spots.map((spot) => (
            <div key={spot.key} className="w-full">
              <CmsLink
                href={spot.href}
                className="group block w-full cursor-pointer !no-underline"
                style={{ textDecoration: 'none' }}
              >
                <div className="relative w-full aspect-[4/3] rounded-md overflow-hidden bg-[#E6DDD0] border border-[#1A1715]/8">
                  <StoreVisual
                    src={spot.imageUrl}
                    alt={spot.name}
                    category={spot.categorySlug}
                    className="object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </div>

                <div className="pt-3.5 text-left" style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#5C554E] font-medium flex flex-wrap items-center gap-x-2">
                    {spot.floor && <span className="text-[#801424] font-semibold">{spot.floor}</span>}
                    {spot.floor && spot.category && <span aria-hidden="true">·</span>}
                    {spot.category && <span>{spot.category}</span>}
                  </div>
                  <h3
                    className="mt-1 text-xl font-normal text-[#1A1715] group-hover:text-[#801424] transition-colors leading-snug"
                    style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                  >
                    {spot.name}
                  </h3>
                </div>
              </CmsLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
