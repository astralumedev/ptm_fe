import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaBuilding,
  FaHistory,
  FaNewspaper,
  FaUsers,
  FaAward,
  FaArrowRight,
  FaChevronDown,
  FaExternalLinkAlt,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaLightbulb,
  FaCompass,
  FaQuoteLeft
} from 'react-icons/fa';
import NavigationBar from '../app/components/NavigationBar';
import PageHeader, { PageHeaderTab } from '../app/components/PageHeader';
import Footer from '../app/components/Footer';
import { useBlock } from '../content/block';
import { CmsLink } from '../content/CmsLink';
import { CmsIcon } from '../content/icons';
import { liveOnly } from '../content/visibility';
import {
  aboutHeroBlock,
  aboutFounderMessageBlock,
  aboutHistoryBlock,
  aboutMediaBlock,
  aboutLeadershipBlock,
  aboutFeaturesBlock,
  aboutFaqBlock,
  aboutCtaBlock,
} from '../content/blocks/pages';

const visible = <T extends { hidden?: boolean }>(items: T[] | undefined) => (items || []).filter((i) => !i.hidden);

const LEGACY_PORTRAITS: Record<string, string> = {
  '/square_silhouette_1.jpeg': '/board_suit_1.svg',
  '/square_silhouette_2.jpeg': '/board_suit_2.svg',
};

const hasLegacyPillars = (items: { title: string }[]) =>
  items.some((p) => p.title === 'Safety & Rigor') &&
  items.every((p) => ['Community First', 'Safety & Rigor', 'Modern Culture'].includes(p.title));

export default function AboutPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const hero = useBlock(aboutHeroBlock);
  const founderMessage = useBlock(aboutFounderMessageBlock);
  const history = useBlock(aboutHistoryBlock);
  const media = useBlock(aboutMediaBlock);
  const leadership = useBlock(aboutLeadershipBlock);
  const features = useBlock(aboutFeaturesBlock);
  const faq = useBlock(aboutFaqBlock);
  const cta = useBlock(aboutCtaBlock);

  // Override untouched pre-redesign seed strings from existing CMS databases while preserving custom edits.
  const isLegacyHero = hero.title === 'About Pokhara Trade Mall';
  const heroTitle = isLegacyHero ? aboutHeroBlock.defaults.title : hero.title;
  const heroSubtitle = hero.subtitle?.startsWith('Discover the story, resilience, vision')
    ? aboutHeroBlock.defaults.subtitle
    : hero.subtitle;
  const isLegacyHeading =
    hero.headingStart === 'A Landmark Born from ' && hero.headingHighlight === 'Collective Vision';
  const heroHeadingStart = isLegacyHeading ? aboutHeroBlock.defaults.headingStart : hero.headingStart;
  const heroHeadingHighlight = isLegacyHeading ? aboutHeroBlock.defaults.headingHighlight : hero.headingHighlight;
  const heroHeadingEnd = isLegacyHeading ? aboutHeroBlock.defaults.headingEnd : hero.headingEnd;
  const heroIntro = hero.intro?.startsWith('Standing tall at the historic intersection of')
    ? aboutHeroBlock.defaults.intro
    : hero.intro;
  const heroBody = hero.body?.startsWith('Across 6 expansive levels, PTM houses over')
    ? aboutHeroBlock.defaults.body
    : hero.body;

  const rawPillars = hero.pillars || [];
  const pillars = hasLegacyPillars(rawPillars)
    ? aboutHeroBlock.defaults.pillars
    : rawPillars.map((p) =>
        p.title === 'Safety & Rigor' ? aboutHeroBlock.defaults.pillars[1] : p
      );

  const statsHeading =
    hero.statsHeading === 'Scaling Retail & Entertainment in Gandaki'
      ? aboutHeroBlock.defaults.statsHeading
      : hero.statsHeading;
  const stats = (hero.stats || []).map((stat) => {
    if (stat.label === 'Investment' && (stat.value === 'NPR 1B+' || stat.value === 'NPR 2B+')) {
      return aboutHeroBlock.defaults.stats[0];
    }
    if (stat.label === 'Seismic Safety' && stat.value === '100%') {
      return aboutHeroBlock.defaults.stats[5];
    }
    return stat;
  });

  const isLegacyHistory = history.heading === 'The Journey of Pokhara Trade Mall';
  const historyTabLabel = isLegacyHistory ? aboutHistoryBlock.defaults.tabLabel : history.tabLabel;
  const historyHeading = isLegacyHistory ? aboutHistoryBlock.defaults.heading : history.heading;
  const historyIntro = history.intro?.startsWith('From an ambitious collaborative initiative')
    ? aboutHistoryBlock.defaults.intro
    : history.intro;
  const timelineEvents = visible(
    isLegacyHistory && history.events?.[1]?.description?.includes('NPR 1 Billion')
      ? aboutHistoryBlock.defaults.events
      : history.events
  );

  const mediaMentions = liveOnly(media.mentions);

  const isLegacyLeadership = leadership.heading === 'The Board & Executive Team';
  const leadershipTabLabel = isLegacyLeadership ? aboutLeadershipBlock.defaults.tabLabel : leadership.tabLabel;
  const leadershipHeading = isLegacyLeadership ? aboutLeadershipBlock.defaults.heading : leadership.heading;
  const leadershipIntro = leadership.intro?.startsWith('Guided by experienced business pioneers')
    ? aboutLeadershipBlock.defaults.intro
    : leadership.intro;
  const leadershipTeam = visible(leadership.members).map((member) => ({
    ...member,
    image: LEGACY_PORTRAITS[member.image] || member.image,
  }));

  const isLegacyFeatures = features.heading === 'Built for Safety, Comfort & Convenience';
  const featuresTabLabel = isLegacyFeatures ? aboutFeaturesBlock.defaults.tabLabel : features.tabLabel;
  const featuresHeading = isLegacyFeatures ? aboutFeaturesBlock.defaults.heading : features.heading;
  const featuresIntro = features.intro?.startsWith('Every square meter of Pokhara Trade Mall')
    ? aboutFeaturesBlock.defaults.intro
    : features.intro;
  const mallFeatures = visible(
    isLegacyFeatures && features.features?.[0]?.title === 'Earthquake-Resistant Engineering'
      ? aboutFeaturesBlock.defaults.features
      : features.features
  );

  const faqs = visible(faq.faqs);
  const founderParagraphs = (founderMessage.message || '').split(/\n\s*\n/).filter(Boolean);

  const tabs: PageHeaderTab[] = [
    { id: 'overview', label: hero.tabLabel, icon: <FaBuilding className="w-3.5 h-3.5" /> },
    ...(!founderMessage.hidden ? [{ id: 'founder-message', label: founderMessage.tabLabel, icon: <FaQuoteLeft className="w-3.5 h-3.5" /> }] : []),
    ...(!history.hidden ? [{ id: 'history', label: historyTabLabel, icon: <FaHistory className="w-3.5 h-3.5" /> }] : []),
    ...(!media.hidden ? [{ id: 'media', label: media.tabLabel, icon: <FaNewspaper className="w-3.5 h-3.5" /> }] : []),
    ...(!leadership.hidden ? [{ id: 'leadership', label: leadershipTabLabel, icon: <FaUsers className="w-3.5 h-3.5" /> }] : []),
    ...(!features.hidden ? [{ id: 'features', label: featuresTabLabel, icon: <FaAward className="w-3.5 h-3.5" /> }] : []),
    ...(!faq.hidden && faqs.length > 0 ? [{ id: 'faq', label: faq.tabLabel, icon: <FaLightbulb className="w-3.5 h-3.5" /> }] : []),
  ];

  const handleTabClick = (tabId: string) => {
    const el = document.getElementById(tabId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="font-sans-ui min-h-screen bg-[#FAF7F2] text-[#1A1715] selection:bg-[#801424] selection:text-white">
      <NavigationBar />

      {/* Hero Header */}
      <PageHeader
        title={heroTitle}
        subtitle={heroSubtitle}
        badge={hero.badge}
        breadcrumbs={[
          { label: 'About', href: '/about' }
        ]}
        tabs={tabs}
        onTabChange={handleTabClick}
      />

      {/* SECTION 1: MALL INFORMATION & HERO OVERVIEW */}
      <section id="overview" className="relative py-12 md:py-24 bg-[#FAF7F2] border-b border-[#1A1715]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.02em] text-[#1A1715] leading-tight font-arizona-flare">
                {heroHeadingStart}<span className="text-[#801424]">{heroHeadingHighlight}</span>{heroHeadingEnd}
              </h2>

              {heroIntro && (
                <p
                  className="text-base sm:text-lg text-gray-600 leading-relaxed [&_strong]:text-gray-900 [&_a]:text-[#801424] [&_a]:font-semibold"
                  dangerouslySetInnerHTML={{ __html: heroIntro }}
                />
              )}

              {heroBody && (
                <p
                  className="text-sm sm:text-base text-gray-600 leading-relaxed [&_strong]:font-semibold [&_strong]:text-gray-900 [&_a]:text-[#801424] [&_a]:font-semibold"
                  dangerouslySetInnerHTML={{ __html: heroBody }}
                />
              )}

              {/* Core Pillars */}
              {pillars.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                  {pillars.map((pillar, idx) => (
                    <div key={idx} className="flex sm:block gap-3.5 p-4 rounded-md bg-white border border-[#1A1715]/12">
                      <div className="w-9 h-9 shrink-0 rounded-md bg-[#F1EBE1] flex items-center justify-center text-[#801424] sm:mb-3">
                        <CmsIcon name={pillar.icon} className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#1A1715] text-sm mb-1">{pillar.title}</h4>
                        <p className="text-xs text-[#5C554E] leading-normal">
                          {pillar.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                {hero.primaryLabel && (
                  <CmsLink
                    href={hero.primaryHref}
                    className="btn-primary"
                  >
                    <span>{hero.primaryLabel}</span>
                    <FaArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </CmsLink>
                )}

                {hero.secondaryLabel && (
                  <CmsLink
                    href={hero.secondaryHref}
                    className="btn-secondary"
                  >
                    <FaCompass className="w-4 h-4 text-[#801424]" />
                    <span>{hero.secondaryLabel}</span>
                  </CmsLink>
                )}
              </div>

            </motion.div>

            {/* Right Visual Image Collage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none">

                {/* Main Hero Image */}
                <div className="relative rounded-md overflow-hidden shadow-md border border-[#1A1715]/12 aspect-[4/5] group">
                  <img loading="lazy" decoding="async"
                    src={hero.image}
                    alt={hero.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14110F]/85 via-[#14110F]/20 to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h3 className="text-xl font-normal font-arizona-flare">{hero.imageTitle}</h3>
                    {hero.imageLocation && (
                      <p className="text-xs text-[#E6DDD0] mt-1 flex items-center gap-1.5">
                        <FaMapMarkerAlt className="text-[#D4AF72]" />
                        {hero.imageLocation}
                      </p>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>

          </div>

          {/* Key Statistics Grid */}
          {stats.length > 0 && (
            <div className="mt-20 pt-12 border-t border-[#1A1715]/12">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <p className="text-2xl sm:text-3xl font-normal text-[#1A1715] font-arizona-flare">
                  {statsHeading}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {stats.map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25), ease: [0.22, 1, 0.36, 1] }}
                    className="p-5 rounded-md bg-[#F1EBE1]/75 border border-[#1A1715]/10 text-center"
                  >
                    <span className="text-[11px] font-semibold text-[#5C554E] uppercase tracking-[0.12em] block mb-1.5">
                      {stat.label}
                    </span>
                    <div className="text-2xl sm:text-3xl font-normal text-[#801424] font-arizona-flare">
                      {stat.value}
                    </div>
                    <span className="text-[11px] text-[#5C554E] mt-1 block">
                      {stat.sub}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* SECTION 2: MESSAGE FROM OUR FOUNDER & CHAIRMAN */}
      {!founderMessage.hidden && (
      <section id="founder-message" className="py-14 md:py-24 bg-[#F1EBE1] border-b border-[#1A1715]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4"
            >
              <div className="rounded-md overflow-hidden bg-[#FAF7F2] border border-[#1A1715]/12 aspect-[4/5]">
                {founderMessage.image && (
                  <img
                    loading="lazy"
                    decoding="async"
                    src={founderMessage.image}
                    alt={founderMessage.imageAlt || founderMessage.author}
                    className="w-full h-full object-cover object-top"
                  />
                )}
              </div>
              <div className="mt-4 pt-4 border-t border-[#1A1715]/12">
                <p className="text-lg font-normal text-[#1A1715] font-arizona-flare">
                  {founderMessage.author}
                </p>
                {founderMessage.authorRole && (
                  <p className="text-xs font-semibold text-[#801424] mt-0.5">
                    {founderMessage.authorRole}
                  </p>
                )}
                {founderMessage.authorAffiliation && (
                  <p className="text-xs text-[#5C554E] mt-0.5">
                    {founderMessage.authorAffiliation}
                  </p>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-8"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.02em] text-[#1A1715] font-arizona-flare leading-tight">
                {founderMessage.heading}
              </h2>
              <div className="w-16 h-px bg-[#801424] my-6" />
              <div className="space-y-4 text-base sm:text-lg text-[#3D3732] leading-relaxed">
                {founderParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-6 mt-6 border-t border-[#1A1715]/12">
                <p className="font-semibold text-[#1A1715] text-sm">{founderMessage.author}</p>
                {founderMessage.authorRole && (
                  <p className="text-xs text-[#5C554E] mt-0.5">{founderMessage.authorRole}</p>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      )}

      {/* SECTION 3: ARCHITECTURAL CHRONOLOGY */}
      {!history.hidden && (
      <section id="history" className="py-14 md:py-24 bg-[#FAF7F2] border-b border-[#1A1715]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.02em] text-[#1A1715] font-arizona-flare">
              {historyHeading}
            </h2>
            {historyIntro && (
              <p className="text-sm sm:text-base text-[#5C554E] max-w-md leading-relaxed">
                {historyIntro}
              </p>
            )}
          </div>

          <div className="divide-y divide-[#1A1715]/12 border-t border-b border-[#1A1715]/12">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 py-8 md:py-10 items-start"
              >
                {/* Year & Category */}
                <div className="md:col-span-3 space-y-1">
                  {event.year && (
                    <div className="text-2xl sm:text-3xl font-normal text-[#801424] font-arizona-flare leading-tight">
                      {event.year}
                    </div>
                  )}
                  {event.category && (
                    <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C554E]">
                      {event.category}
                    </div>
                  )}
                </div>

                {/* Clean Photo */}
                <div className="md:col-span-4">
                  {event.image && (
                    <div className="rounded-md overflow-hidden bg-[#E6DDD0] aspect-[16/10] border border-[#1A1715]/10">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>

                {/* Title, Concise Summary & Inline Facts */}
                <div className="md:col-span-5 space-y-2.5">
                  <h3 className="text-xl sm:text-2xl font-normal text-[#1A1715] font-arizona-flare leading-snug">
                    {event.title}
                  </h3>
                  <p className="text-sm text-[#5C554E] leading-relaxed">
                    {event.description}
                  </p>
                  {(event.highlights || []).length > 0 && (
                    <p className="text-xs text-[#1A1715]/75 pt-3 mt-3 border-t border-[#1A1715]/10 font-medium">
                      {(event.highlights || []).join(' · ')}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* SECTION 4: MEDIA & PRESS MENTIONS */}
      {!media.hidden && (
      <section id="media" className="py-14 md:py-24 bg-[#F1EBE1] border-b border-[#1A1715]/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-[#1A1715]/12">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.02em] text-[#1A1715] font-arizona-flare">
                {media.heading}
              </h2>
              {media.intro && (
                <p className="mt-3 text-sm sm:text-base text-[#5C554E] leading-relaxed">
                  {media.intro}
                </p>
              )}
            </div>

            {media.inquiryLabel && media.inquiryHref && (
              <div className="flex-shrink-0">
                <CmsLink
                  href={media.inquiryHref}
                  className="btn-secondary text-xs"
                >
                  <FaEnvelope className="w-3.5 h-3.5" />
                  <span>{media.inquiryLabel}</span>
                </CmsLink>
              </div>
            )}
          </div>

          {/* Press Mentions Grid */}
          <div className="m-rail grid grid-cols-1 md:grid-cols-2 gap-6" style={{ ['--rail-pad' as string]: '16px' }}>
            {mediaMentions.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.06, 0.2), ease: [0.22, 1, 0.36, 1] }}
                className="group p-6 sm:p-8 rounded-md bg-white border border-[#1A1715]/12 hover:border-[#801424]/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs text-[#5C554E]">
                    <div>
                      <span className="font-semibold text-[#1A1715]">{item.publisher}</span>
                      {item.date && <span className="ml-2">· {item.date}</span>}
                    </div>
                    {item.tag && (
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#801424]">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg sm:text-xl font-normal text-[#1A1715] mb-3 group-hover:text-[#801424] transition-colors leading-snug font-arizona-flare">
                    &ldquo;{item.headline}&rdquo;
                  </h3>

                  {item.quote && (
                    <div className="pl-4 border-l-2 border-[#801424] mt-3">
                      <p className="text-sm text-[#5C554E] leading-relaxed">
                        {item.quote}
                      </p>
                    </div>
                  )}
                </div>

                {item.url && (
                  <div className="pt-4 mt-5 border-t border-[#1A1715]/10 flex items-center justify-end text-xs">
                    <CmsLink href={item.url} className="text-[#801424] font-semibold inline-flex items-center gap-1.5 hover:underline">
                      <span>{media.linkLabel}</span>
                      <FaExternalLinkAlt className="w-2.5 h-2.5" />
                    </CmsLink>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Press Kit Callout Banner */}
          {!media.kitHidden && (
            <div className="mt-10 p-8 rounded-md bg-[#1E1916] text-[#FAF7F2] border border-[#A6844E]/25 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <h4 className="text-xl sm:text-2xl font-normal font-arizona-flare">{media.kitHeading}</h4>
                <p className="text-xs sm:text-sm text-[#FAF7F2]/80 max-w-xl">
                  {media.kitText}
                </p>
              </div>
              {media.kitButtonLabel && (
                <CmsLink
                  href={media.kitButtonHref}
                  className="btn-primary flex-shrink-0"
                >
                  <FaPhoneAlt className="w-3 h-3" />
                  <span>{media.kitButtonLabel}</span>
                </CmsLink>
              )}
            </div>
          )}

        </div>
      </section>
      )}

      {/* SECTION 5: BOARD MEMBERS & EXECUTIVE LEADERSHIP */}
      {!leadership.hidden && (
      <section id="leadership" className="py-14 md:py-24 bg-[#FAF7F2] border-b border-[#1A1715]/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.02em] text-[#1A1715] font-arizona-flare">
              {leadershipHeading}
            </h2>
            {leadershipIntro && (
              <p className="mt-4 text-sm sm:text-base text-[#5C554E] leading-relaxed">
                {leadershipIntro}
              </p>
            )}
          </div>

          {/* Leadership Cards Grid */}
          <div className="m-rail m-rail-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" style={{ ['--rail-pad' as string]: '16px' }}>
            {leadershipTeam.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.06, 0.2), ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-md border border-[#1A1715]/12 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-square bg-[#EFE9DF] overflow-hidden border-b border-[#1A1715]/10">
                  {member.image && (
                    <img
                      loading="lazy"
                      decoding="async"
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  {member.role && (
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#801424] mb-1">
                      {member.role}
                    </span>
                  )}
                  <h3 className="text-xl font-normal text-[#1A1715] font-arizona-flare">
                    {member.name}
                  </h3>
                  {member.subtitle && (
                    <p className="text-xs font-medium text-[#5C554E] mt-0.5 mb-3">
                      {member.subtitle}
                    </p>
                  )}
                  <p className="text-xs text-[#5C554E] leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Message from Managing Director */}
          {!leadership.messageHidden && (
            <div className="mt-12 bg-white p-8 sm:p-10 rounded-md border border-[#1A1715]/12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-normal text-[#1A1715] font-arizona-flare">
                    &ldquo;{leadership.messageHeading}&rdquo;
                  </h3>
                  <p className="text-sm sm:text-base text-[#5C554E] leading-relaxed">
                    &ldquo;{leadership.messageText}&rdquo;
                  </p>
                  <div className="pt-2">
                    <p className="font-semibold text-[#1A1715] text-sm">{leadership.messageAuthor}</p>
                    <p className="text-xs text-[#5C554E]">{leadership.messageAuthorTitle}</p>
                  </div>
                </div>

                <div className="lg:col-span-4 flex justify-center lg:justify-end">
                  <div className="p-6 rounded-md bg-[#F1EBE1] border border-[#1A1715]/12 text-center w-full max-w-xs">
                    {leadership.logo && (
                      <img loading="lazy" decoding="async"
                        src={leadership.logo}
                        alt="Pokhara Trade Mall Logo"
                        className="w-36 h-auto mx-auto mb-3"
                      />
                    )}
                    <p className="text-xs text-[#5C554E] font-medium">
                      {leadership.logoCaption}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>
      )}

      {/* SECTION 6: ARCHITECTURAL FEATURES & COMMUNITY IMPACT */}
      {!features.hidden && (
      <section id="features" className="py-14 md:py-24 bg-[#F1EBE1] border-b border-[#1A1715]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#1A1715]/12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.02em] text-[#1A1715] font-arizona-flare">
              {featuresHeading}
            </h2>
            {featuresIntro && (
              <p className="text-sm sm:text-base text-[#5C554E] max-w-md leading-relaxed">
                {featuresIntro}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1A1715]/12 border border-[#1A1715]/12 rounded-md overflow-hidden">
            {mallFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-7 bg-[#FAF7F2] space-y-2.5"
              >
                <div className="flex items-center gap-3">
                  <CmsIcon name={feat.icon} className="w-4 h-4 text-[#801424] flex-shrink-0" />
                  <h3 className="text-lg font-normal text-[#1A1715] font-arizona-flare">
                    {feat.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#5C554E] leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Community & Sustainability Showcase */}
          {!features.communityHidden && (
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-[#1E1916] text-[#FAF7F2] rounded-md p-8 sm:p-10 border border-[#A6844E]/25">
              <div className="space-y-4">
                <h3 className="text-2xl sm:text-3xl font-normal font-arizona-flare">
                  {features.communityHeading}
                </h3>
                <p className="text-sm text-[#FAF7F2]/80 leading-relaxed">
                  {features.communityText}
                </p>
                {(features.communityChips || []).length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2 text-xs">
                    {(features.communityChips || []).map((chip, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-sm bg-white/10 text-[#FAF7F2]/90">{chip}</span>
                    ))}
                  </div>
                )}
              </div>

              {features.communityImage && (
                <div className="relative rounded-md overflow-hidden aspect-[16/10] border border-white/10">
                  <img loading="lazy" decoding="async"
                    src={features.communityImage}
                    alt={features.communityImageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          )}

        </div>
      </section>
      )}

      {/* SECTION 7: VISITOR FAQ ACCORDION */}
      {!faq.hidden && faqs.length > 0 && (
      <section id="faq" className="py-14 md:py-24 bg-[#FAF7F2] border-b border-[#1A1715]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#1A1715] font-arizona-flare">
              {faq.heading}
            </h2>
            {faq.intro && (
              <p className="mt-3 text-sm text-[#5C554E] leading-relaxed">
                {faq.intro}
              </p>
            )}
          </div>

          <div className="space-y-3">
            {faqs.map((item, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className={`rounded-md border transition-colors overflow-hidden ${
                    isOpen ? 'bg-white border-[#801424]/40' : 'bg-white border-[#1A1715]/12 hover:border-[#1A1715]/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-normal text-[#1A1715] text-base sm:text-lg font-arizona-flare">
                      {item.q}
                    </span>
                    <FaChevronDown
                      className={`w-3.5 h-3.5 text-[#801424] flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-6 pb-5 text-sm text-[#5C554E] leading-relaxed border-t border-[#1A1715]/10 pt-3.5 whitespace-pre-line">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>
      )}

      {/* SECTION 8: INTERACTIVE CALL TO ACTION */}
      {!cta.hidden && (
      <section className="py-14 md:py-20 bg-[#F1EBE1] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-md bg-[#540D18] text-[#FAF7F2] p-8 sm:p-14 md:p-16 border border-[#A6844E]/25">
            <div className="max-w-3xl space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.02em] font-arizona-flare leading-tight">
                {cta.heading}
              </h2>

              <p className="text-sm sm:text-base text-[#FAF7F2]/80 leading-relaxed max-w-2xl">
                {cta.text}
              </p>

              {(cta.buttons || []).length > 0 && (
                <div className="flex flex-wrap items-center gap-4 pt-4">
                  {(cta.buttons || []).map((btn, idx) => (
                    <CmsLink key={idx} href={btn.href} className={btn.style || 'btn-white'}>
                      <CmsIcon name={btn.icon} className="w-4 h-4" />
                      <span>{btn.label}</span>
                    </CmsLink>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      )}

      <Footer />
    </div>
  );
}
