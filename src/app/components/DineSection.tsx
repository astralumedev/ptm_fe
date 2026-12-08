import { useBlock } from '@/content/block';
import { StoreVisual } from '@/app/components/StoreVisual';
import { CmsLink } from '@/content/CmsLink';
import { homeDiningBlock, useStoreCards } from '@/content/blocks/home';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

export default function DineSection() {
  const content = useBlock(homeDiningBlock);
  const cards = useStoreCards(content.items, 'eatery');
  if (content.show === false || cards.length === 0) return null;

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
            <p
              className="text-[#5C554E] text-sm md:text-base leading-relaxed mt-3 max-w-xl"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
            >
              {content.intro}
            </p>
          </div>

          <div className="flex-shrink-0">
            <CmsLink href={content.seeAllLink} className="btn-link">
              <span>{content.seeAllLabel}</span>
              <FaArrowRight className="w-3 h-3" />
            </CmsLink>
          </div>
        </div>

        {/* Full-Bleed Atmospheric Culinary Grid */}
        <div
          className="m-rail grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-7"
          style={{ ['--rail-pad' as string]: '16px' }}
        >
          {cards.map((spot, index) => (
            <motion.div
              key={spot.key}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.25), ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.15 }}
              className={`w-full ${spot.colSpanClass || (spot.wide ? 'md:col-span-2' : 'md:col-span-1')}`}
            >
              <CmsLink
                href={spot.href}
                className="group relative block w-full overflow-hidden rounded-md cursor-pointer !no-underline bg-[#1E1916]"
                style={{ textDecoration: 'none' }}
              >
                <div className={`relative w-full ${spot.tall ? 'h-68 sm:h-76 lg:h-84' : 'h-60 sm:h-68 lg:h-76'} overflow-hidden`}>
                  <StoreVisual
                    src={spot.imageUrl}
                    alt={spot.name}
                    category={spot.categorySlug}
                    tone="dark"
                    className="object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-700 ease-out opacity-95 group-hover:opacity-100"
                  />

                  {/* Warm Espresso Scrim at Bottom Only */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1410]/90 via-[#1A1410]/25 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex items-end justify-between gap-4 z-10 text-left">
                    <div>
                      <div
                        className="text-[11px] uppercase tracking-[0.15em] text-[#D4AF72] font-semibold mb-1"
                        style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
                      >
                        {[spot.floor, spot.category].filter(Boolean).join(' · ')}
                      </div>

                      <h3
                        className="text-xl md:text-2xl font-normal text-[#FAF7F2] leading-snug group-hover:text-white transition-colors"
                        style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                      >
                        {spot.name}
                      </h3>
                    </div>

                    <span
                      className="text-[#FAF7F2]/75 group-hover:text-[#FAF7F2] group-hover:translate-x-1 transition-all text-base flex-shrink-0 pb-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </div>
                </div>
              </CmsLink>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
