import { useState, useEffect, useMemo } from 'react';
import { storeCategorySlugs } from '@/content/blocks/directory';
import { StoreVisual } from '@/app/components/StoreVisual';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaPhoneAlt,
  FaClock,
  FaArrowRight,
  FaEnvelope,
  FaHandshake,
  FaPaperPlane,
  FaTimes,
} from 'react-icons/fa';
import NavigationBar from '../app/components/NavigationBar';
import PageHeader, { PageHeaderTab } from '../app/components/PageHeader';
import Footer from '../app/components/Footer';
import api from '../services/api';
import { Store } from '../data/models/Store';
import { useBlock, useBundle } from '../content/block';
import { CmsLink } from '../content/CmsLink';
import { CmsIcon } from '../content/icons';
import { useCategories, type Category } from '../content/blocks/categories';
import { servicesPageBlock, servicesAmenitiesBlock, type ServiceSection } from '../content/blocks/pages';
import { submitForm } from '../content/forms';

const serif = { fontFamily: "'Arizona Flare', 'Times New Roman', serif" };

interface ServiceGroup {
  cat: Category;
  id: string;
  tabLabel: string;
  eyebrow: string;
  heading: string;
  intro: string;
  stores: Store[];
}

const lower = (v?: string | null) => (v || '').toLowerCase();

/** Groups service stores under the "Services" categories; per-category texts come from the CMS. */
function useServiceGroups(stores: Store[]): ServiceGroup[] {
  const { bySector, find } = useCategories();
  const { sections } = useBlock(servicesPageBlock);
  return useMemo(() => {
    const copyFor = (slug: string): ServiceSection | undefined => (sections || []).find((s) => s.category === slug);
    const groups: ServiceGroup[] = [];
    for (const cat of bySector('service')) {
      const copy = copyFor(cat.slug);
      if (copy?.hidden) continue;
      const codes = new Set([cat.slug, ...(cat.aliases || []), ...(copy?.matchTags || [])].map(lower));
      groups.push({
        cat,
        id: copy?.anchor?.trim() || cat.slug,
        tabLabel: copy?.tabLabel || cat.shortName || cat.name,
        eyebrow: copy?.eyebrow || cat.subtitle || '',
        heading: copy?.heading || cat.name,
        intro: copy?.intro || cat.description || '',
        stores: stores.filter(
          (s) =>
            storeCategorySlugs(s).some((c) => find(c)?.slug === cat.slug || codes.has(lower(c))) ||
            (s.tags || []).some((t) => codes.has(lower(t)))
        ),
      });
    }
    return groups;
  }, [stores, sections, bySector, find]);
}

const leasingInput =
  'w-full px-4 py-3 rounded-xl border border-white/15 bg-white/5 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-red-400 focus:ring-1 focus:ring-red-400 transition-colors';
const leasingLabel = 'block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wider';

function LeasingForm({ heading, intro, submitLabel, successText, onClose }: { heading: string; intro: string; submitLabel: string; successText: string; onClose: () => void }) {
  const { visible } = useCategories();
  const empty = { name: '', phone: '', email: '', business: '', category: '', size: '', message: '' };
  const [data, setData] = useState(empty);
  const [honeypot, setHoneypot] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setData({ ...data, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError(null);
    try {
      await submitForm('leasing', data, honeypot);
      setDone(true);
      setData(empty);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="relative z-10 mt-8 pt-8 border-t border-white/10">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="space-y-1">
          <h4 className="text-xl sm:text-2xl font-bold" style={serif}>{heading}</h4>
          {intro && <p className="text-sm text-gray-300 font-light">{intro}</p>}
        </div>
        <button type="button" onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors" aria-label="Close leasing form">
          <FaTimes className="w-4 h-4" />
        </button>
      </div>

      {done ? (
        <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 text-center space-y-3" role="status">
          <p className="text-sm text-emerald-200">{successText}</p>
          <button type="button" onClick={() => setDone(false)} className="btn-dark text-xs">Send another enquiry</button>
        </div>
      ) : (
        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
            value={honeypot} onChange={(e) => setHoneypot(e.target.value)}
            style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, opacity: 0 }}
          />
          <div>
            <label htmlFor="lease-name" className={leasingLabel}>Your Name *</label>
            <input id="lease-name" required maxLength={120} value={data.name} onChange={set('name')} className={leasingInput} placeholder="e.g. Ramesh Shrestha" />
          </div>
          <div>
            <label htmlFor="lease-phone" className={leasingLabel}>Phone Number *</label>
            <input id="lease-phone" type="tel" required maxLength={40} value={data.phone} onChange={set('phone')} className={leasingInput} placeholder="+977 98..." />
          </div>
          <div>
            <label htmlFor="lease-email" className={leasingLabel}>Email Address</label>
            <input id="lease-email" type="email" maxLength={200} value={data.email} onChange={set('email')} className={leasingInput} placeholder="name@example.com" />
          </div>
          <div>
            <label htmlFor="lease-business" className={leasingLabel}>Business / Brand Name *</label>
            <input id="lease-business" required maxLength={160} value={data.business} onChange={set('business')} className={leasingInput} />
          </div>
          <div>
            <label htmlFor="lease-category" className={leasingLabel}>Business Category</label>
            <select id="lease-category" value={data.category} onChange={set('category')} className={`${leasingInput} [&_option]:text-gray-900`}>
              <option value="">Select a category</option>
              {visible.map((c) => (
                <option key={c.slug} value={c.name}>{c.name}</option>
              ))}
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label htmlFor="lease-size" className={leasingLabel}>Space Needed</label>
            <input id="lease-size" maxLength={80} value={data.size} onChange={set('size')} className={leasingInput} placeholder="e.g. 1 shutter, kiosk, 500 sq ft" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="lease-message" className={leasingLabel}>Message</label>
            <textarea id="lease-message" rows={3} maxLength={5000} value={data.message} onChange={set('message')} className={`${leasingInput} resize-none`} />
          </div>
          {error && (
            <p className="sm:col-span-2 text-xs text-red-200 bg-red-500/10 border border-red-400/30 rounded-xl px-4 py-3" role="alert">{error}</p>
          )}
          <div className="sm:col-span-2">
            <button type="submit" disabled={sending} aria-busy={sending} className="btn-primary w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed">
              <FaPaperPlane className="w-3.5 h-3.5" />
              <span>{sending ? 'Sending…' : submitLabel}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function ServicesPage() {
  const location = useLocation();
  const page = useBlock(servicesPageBlock);
  const amenities = useBlock(servicesAmenitiesBlock);
  const settings = useBundle()?.settings?.[0];
  const [allServices, setAllServices] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [leasingOpen, setLeasingOpen] = useState(false);
  const groups = useServiceGroups(allServices);
  const hotline = (settings?.phone || '').split('/')[0].trim();
  const amenityId = amenities.anchor?.trim() || 'parking';
  const cards = (amenities.cards || []).filter((c) => !c.hidden);

  // Sync scroll hash
  useEffect(() => {
    if (location.hash) {
      const elementId = location.hash.replace('#', '');
      const el = document.getElementById(elementId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      }
    }
  }, [location.hash, loading]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const response = await api.getStores({
          filter: { status: 'published', type: 'service' },
        });
        setAllServices(response.data || []);
      } catch (err) {
        console.error('Error loading services stores:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const tabs: PageHeaderTab[] = [
    ...groups.map((g) => ({ id: g.id, label: g.tabLabel, icon: <CmsIcon name={g.cat.icon} className="w-3.5 h-3.5" /> })),
    ...(!amenities.hidden ? [{ id: amenityId, label: amenities.tabLabel, icon: <CmsIcon name="parking" className="w-3.5 h-3.5" /> }] : []),
  ];

  const handleTabClick = (tabId: string) => {
    const el = document.getElementById(tabId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderServiceCards = (stores: Store[]) =>
    stores.length === 0 ? (
      <p className="py-8 text-center text-sm text-[#5C554E] bg-white rounded-md border border-dashed border-[#1A1715]/15">{page.emptyText}</p>
    ) : (
    <div className="m-rail grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ ['--rail-pad' as string]: '16px' }}>
      {stores.map((store, index) => (
        <motion.div
          key={store.id}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
          className="h-full"
        >
          <div className="group relative bg-white rounded-md border border-[#1A1715]/12 hover:border-[#801424]/40 transition-colors overflow-hidden flex flex-col justify-between h-full">
            <div className="relative h-44 w-full overflow-hidden bg-[#E6DDD0]">
              <StoreVisual src={store.cover?.data?.full_url} alt={store.name} category={store.categorySlug || store.category} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.12em] text-[#5C554E] font-medium flex flex-wrap items-center gap-x-2 mb-2.5">
                  <span className="text-[#801424] font-semibold">{store.floor || '3rd Floor'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{store.category || 'Service'}</span>
                </div>

                <div className="flex items-start gap-3 mb-2">
                  <div className="w-10 h-10 rounded-md overflow-hidden border border-[#1A1715]/12 bg-white flex-shrink-0">
                    <StoreVisual variant="logo" src={store.logo?.data?.full_url} alt={`${store.name} logo`} category={store.categorySlug || store.category} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className="text-base font-normal text-[#1A1715] group-hover:text-[#801424] transition-colors leading-snug"
                      style={serif}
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
                {store.operation_hours && (
                  <div className="flex items-center text-[11px] text-[#5C554E] gap-1">
                    <FaClock className="w-3 h-3 text-[#801424]" />
                    <span>{store.operation_hours.split(';')[0]}</span>
                  </div>
                )}

                <div className="flex items-center gap-2 ml-auto">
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
                    <span>{page.cardLinkLabel}</span>
                    <FaArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A1715] flex flex-col" style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}>
      {/* Navigation */}
      <NavigationBar />

      {/* Hero Header */}
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        badge={page.badge}
        breadcrumbs={[
          { label: 'Services' },
        ]}
        tabs={tabs}
        onTabChange={handleTabClick}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 space-y-14 md:space-y-24">

        {/* One section per "Services" category */}
        {groups.map((group) => (
          <section key={group.cat.slug} id={group.id} className="scroll-mt-28 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#1A1715]/12">
              <div>
                <h2
                  className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#1A1715] tracking-[-0.015em]"
                  style={serif}
                >
                  {group.heading}
                </h2>
              </div>
              {group.intro && (
                <p className="text-xs sm:text-sm text-[#5C554E] max-w-md">
                  {group.intro}
                </p>
              )}
            </div>

            {loading ? (
              <div className="py-12 flex justify-center"><div className="w-8 h-8 border-3 border-[#801424] border-t-transparent rounded-full animate-spin" /></div>
            ) : (
              renderServiceCards(group.stores)
            )}
          </section>
        ))}

        {/* MALL SERVICES, PARKING & GUEST CONVENIENCES */}
        {!amenities.hidden && (
        <section id={amenityId} className="scroll-mt-28 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#1A1715]/12">
            <div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#1A1715] tracking-[-0.015em]"
                style={serif}
              >
                {amenities.heading}
              </h2>
            </div>
            {amenities.intro && (
              <p className="text-xs sm:text-sm text-[#5C554E] max-w-md">
                {amenities.intro}
              </p>
            )}
          </div>

          {/* Amenities Breakdown */}
          {cards.length > 0 && (
            <div className="m-rail grid grid-cols-1 md:grid-cols-3 gap-6" style={{ ['--rail-pad' as string]: '16px' }}>
              {cards.map((card, idx) => {
                const bullets = card.bullets || [];
                const hasDetails = card.showHotline || card.hours;
                return (
                  <div key={idx} className="bg-white rounded-md p-6 sm:p-8 border border-[#1A1715]/12 space-y-4">
                    <div className="w-11 h-11 rounded-md bg-[#F1EBE1] text-[#801424] flex items-center justify-center text-lg">
                      <CmsIcon name={card.icon} fallback="info" />
                    </div>
                    <h3 className="text-xl font-normal text-[#1A1715]" style={serif}>
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C554E] leading-relaxed">
                      {card.body}
                    </p>
                    {bullets.length > 0 && (
                      <ul className="text-xs text-[#5C554E] space-y-2 pt-2 border-t border-[#1A1715]/10">
                        {bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-center gap-2">
                            <CmsIcon name={b.icon} fallback="star" className="w-3.5 h-3.5 text-[#801424]" /> {b.text}
                          </li>
                        ))}
                      </ul>
                    )}
                    {card.linkLabel && card.linkHref && (
                      <div className="pt-2 border-t border-[#1A1715]/10">
                        <CmsLink
                          href={card.linkHref}
                          className="inline-flex items-center gap-2 py-2.5 -my-2.5 text-xs font-semibold text-[#801424] hover:text-[#540D18] no-underline"
                        >
                          <span>{card.linkLabel}</span>
                          <FaArrowRight className="w-3 h-3" />
                        </CmsLink>
                      </div>
                    )}
                    {hasDetails && (
                      <div className="pt-2 border-t border-[#1A1715]/10 text-xs text-[#5C554E] space-y-1">
                        {card.showHotline && hotline && <p><strong>{card.hotlineLabel}</strong> {hotline}</p>}
                        {card.hours && <p><strong>{card.hoursLabel}</strong> {card.hours}</p>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Get In Touch CTA Banner */}
          {!amenities.ctaHidden && (
            <div className="bg-[#1E1916] text-[#FAF7F2] rounded-md p-8 sm:p-10 md:p-12 border border-[#A6844E]/25">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <h3
                    className="text-2xl sm:text-3xl font-normal"
                    style={serif}
                  >
                    {amenities.ctaHeading}
                  </h3>
                  <p className="text-sm text-[#FAF7F2]/80">
                    {amenities.ctaText}
                  </p>
                </div>
                <div className="flex-shrink-0 flex flex-wrap gap-3">
                  {amenities.ctaButtonLabel && (
                    <CmsLink
                      href={amenities.ctaButtonHref}
                      className="btn-primary"
                    >
                      <FaEnvelope className="w-3.5 h-3.5" />
                      <span>{amenities.ctaButtonLabel}</span>
                    </CmsLink>
                  )}
                  {amenities.leasingButtonLabel && (
                    <button
                      type="button"
                      onClick={() => setLeasingOpen((o) => !o)}
                      aria-expanded={leasingOpen}
                      className="btn-dark"
                    >
                      <FaHandshake className="w-3.5 h-3.5" />
                      <span>{amenities.leasingButtonLabel}</span>
                    </button>
                  )}
                </div>
              </div>

              {leasingOpen && amenities.leasingButtonLabel && (
                <LeasingForm
                  heading={amenities.leasingHeading}
                  intro={amenities.leasingIntro}
                  submitLabel={amenities.leasingSubmitLabel}
                  successText={amenities.leasingSuccess}
                  onClose={() => setLeasingOpen(false)}
                />
              )}
            </div>
          )}
        </section>
        )}

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
