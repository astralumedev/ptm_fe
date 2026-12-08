import { useBlock } from '@/content/block';
import { StoreVisual } from '@/app/components/StoreVisual';
import { CmsLink } from '@/content/CmsLink';
import { homeFeaturedBlock, useStoreCards } from '@/content/blocks/home';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

export default function FeaturedStoresSection() {
  const content = useBlock(homeFeaturedBlock);
  const cards = useStoreCards(content.items, 'retail');
  if (content.show === false || cards.length === 0) return null;

  return (
    <section className="w-full py-16 md:py-24 bg-[#FAF7F2]">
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

        {/* Architectural Lookbook Grid (horizontal rail on mobile, 3-col on desktop) */}
        <div
          className="m-rail grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-12"
          style={{ ['--rail-pad' as string]: '16px' }}
        >
          {cards.map((store, index) => (
            <motion.div
              key={store.key}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.25), ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.15 }}
              className={`w-full ${store.colSpanClass || (store.wide ? 'md:col-span-2' : 'md:col-span-1')}`}
            >
              <CmsLink
                href={store.href}
                className="group block w-full cursor-pointer !no-underline"
                style={{ textDecoration: 'none' }}
              >
                {/* Clean Edge-to-Edge Architectural Photo Frame */}
                <div
                  className={`relative w-full rounded-md overflow-hidden bg-[#E6DDD0] ${
                    store.tall ? 'h-64 sm:h-72 lg:h-80' : 'h-56 sm:h-64 lg:h-72'
                  }`}
                >
                  <StoreVisual
                    src={store.imageUrl}
                    alt={store.name}
                    category={store.categorySlug}
                    className="object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Unboxed Editorial Caption */}
                <div className="pt-3.5 text-left" style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#5C554E] font-medium flex flex-wrap items-center gap-x-2">
                    {store.floor && <span className="text-[#801424] font-semibold">{store.floor}</span>}
                    {store.floor && store.category && <span aria-hidden="true">·</span>}
                    {store.category && <span>{store.category}</span>}
                  </div>
                  <h3
                    className="mt-1 text-xl md:text-[22px] font-normal text-[#1A1715] group-hover:text-[#801424] transition-colors leading-snug"
                    style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                  >
                    <span className="group-hover:underline decoration-[#801424]/40 underline-offset-4">
                      {store.name}
                    </span>
                  </h3>
                </div>
              </CmsLink>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
