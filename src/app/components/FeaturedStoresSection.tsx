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

  const displayCards = cards.slice(0, 10);

  return (
    <section className="w-full py-14 md:py-20 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-5 mb-8 md:mb-10 border-b border-[#1A1715]/12 gap-5">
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

        {/* Uniform 5-Column Lookbook (compact rail on mobile, balanced 5-col on desktop) */}
        <div
          className="m-rail m-rail-sm grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-7 md:gap-x-5 md:gap-y-8"
          style={{ ['--rail-pad' as string]: '16px' }}
        >
          {displayCards.map((store, index) => (
            <motion.div
              key={store.key}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.15 }}
              className="w-full"
            >
              <CmsLink
                href={store.href}
                className="group block w-full cursor-pointer !no-underline"
                style={{ textDecoration: 'none' }}
              >
                {/* Uniform 4:3 Architectural Photo Frame */}
                <div className="relative w-full aspect-[4/3] rounded-md overflow-hidden bg-[#E6DDD0] border border-[#1A1715]/8">
                  <StoreVisual
                    src={store.imageUrl}
                    alt={store.name}
                    category={store.categorySlug}
                    className="object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Unboxed Editorial Caption */}
                <div className="pt-2.5 text-left" style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}>
                  <div className="text-[10px] uppercase tracking-[0.13em] text-[#5C554E] font-medium flex flex-wrap items-center gap-x-1.5">
                    {store.floor && <span className="text-[#801424] font-semibold">{store.floor}</span>}
                    {store.floor && store.category && <span aria-hidden="true">·</span>}
                    {store.category && <span>{store.category}</span>}
                  </div>
                  <h3
                    className="mt-1 text-base md:text-[17px] font-normal text-[#1A1715] group-hover:text-[#801424] transition-colors leading-snug line-clamp-1"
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
