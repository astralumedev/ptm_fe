import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useBlock } from '@/content/block';
import { CmsLink } from '@/content/CmsLink';
import { liveOnly } from '@/content/visibility';
import { homeOpeningSoonBlock } from '@/content/blocks/home';

export default function OpeningSoonSection() {
  const content = useBlock(homeOpeningSoonBlock);
  const upcoming = useMemo(() => liveOnly(content.items), [content.items]);
  if (content.show === false || upcoming.length === 0) return null;

  return (
    <section className="w-full py-16 md:py-24 bg-[#1E1916] text-[#FAF7F2] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="pb-6 mb-10 border-b border-white/12 max-w-2xl">
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF72] block mb-2.5"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
          >
            Arriving at PTM
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#FAF7F2] tracking-[-0.02em] leading-[1.08]"
            style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
          >
            {content.title}
          </h2>
          <p
            className="text-[#FAF7F2]/70 text-sm md:text-base leading-relaxed mt-3"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
          >
            {content.intro}
          </p>
        </div>

        <div
          className="m-rail grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
          style={{ ['--rail-pad' as string]: '16px' }}
        >
          {upcoming.map((store, index) => (
            <motion.div
              key={`${store.name}-${index}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.25), ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.15 }}
              className="bg-[#27211D] rounded-md overflow-hidden border border-white/10 hover:border-[#A6844E]/50 transition-colors flex flex-col sm:flex-row"
            >
              <div className="relative w-full sm:w-2/5 h-48 sm:h-auto overflow-hidden bg-[#121010]">
                <img
                  loading="lazy"
                  decoding="async"
                  src={store.imageUrl}
                  alt={store.name}
                  className="object-cover w-full h-full hover:scale-[1.03] transition-transform duration-700"
                />
                <span
                  className="absolute top-3 left-3 bg-[#801424] text-[#FAF7F2] text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-sm"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
                >
                  {content.badge}
                </span>
              </div>

              <div
                className="p-5 md:p-6 sm:w-3/5 flex flex-col justify-between"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px]">
                    <span className="text-[#D4AF72] font-semibold tracking-[0.12em] uppercase">
                      {store.category}
                    </span>
                    <span className="text-[#FAF7F2]/75 font-medium">{store.expectedDate}</span>
                  </div>

                  <h3
                    className="text-xl font-normal text-[#FAF7F2] mb-2 leading-snug"
                    style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                  >
                    {store.href ? (
                      <CmsLink href={store.href} className="text-[#FAF7F2] hover:text-[#D4AF72] transition-colors !no-underline">
                        {store.name}
                      </CmsLink>
                    ) : (
                      store.name
                    )}
                  </h3>

                  <p className="text-xs text-[#FAF7F2]/75 leading-relaxed mb-4">{store.teaser}</p>
                </div>

                <div className="pt-3 border-t border-white/10 text-xs text-[#FAF7F2]/70">
                  {store.floor}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
