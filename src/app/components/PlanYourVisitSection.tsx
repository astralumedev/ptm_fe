import { Link } from 'react-router-dom';
import { useBundle, useBlock } from '@/content/block';
import { useMallHours, siteFooterBlock } from '@/content/blocks/site';
import { getMallLiveStatus } from '@/lib/mallStatus';

const FLOORS = [
  { id: 'ground_floor', short: 'G', name: 'Ground Floor', note: 'Retail, cosmetics & atrium' },
  { id: 'first_floor', short: '1F', name: 'First Floor', note: 'Apparel, footwear & cafes' },
  { id: 'second_floor', short: '2F', name: 'Second Floor', note: 'Electronics, lifestyle & services' },
  { id: 'third_floor', short: '3F', name: 'Third & Top Floor', note: 'Dining, QFX Cinemas & offices' },
];

export default function PlanYourVisitSection() {
  const hours = useMallHours();
  const footer = useBlock(siteFooterBlock);
  const settings = useBundle()?.settings?.[0];
  const liveStatus = getMallLiveStatus();
  const address = footer.address || settings?.address || 'Chipledhunga Road, Pokhara 33700';

  return (
    <section
      className="w-full py-16 md:py-24 bg-[#FAF7F2]"
      style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 mb-10 border-b border-[#1A1715]/12 gap-5">
          <div className="flex items-center gap-4">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1715] tracking-[-0.02em] leading-[1.08]"
              style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
            >
              Visit Us
            </h2>
            <svg
              viewBox="0 0 80 14"
              className="w-16 h-3 text-[#A6844E] hidden sm:block"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 13L18 4L28 9L43 1L54 8L64 5L79 13"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <Link to="/mall-map" className="btn-primary self-start md:self-auto">
            <span>Mall Map</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* 3-Column Architectural Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 lg:divide-x divide-[#1A1715]/12">
          {/* Column 1: Opening Hours & Live Status */}
          <div className="lg:col-span-4 lg:pr-10 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h3
                className="text-xl text-[#1A1715]"
                style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
              >
                Hours
              </h3>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1A1715]">
                <span
                  className={`w-2 h-2 rounded-full ${
                    liveStatus.isOpen ? 'bg-emerald-600' : 'bg-amber-600'
                  }`}
                  aria-hidden="true"
                />
                {liveStatus.label}
              </span>
            </div>

            <div className="divide-y divide-[#1A1715]/10 text-sm">
              {(hours.rows || []).filter((r) => r && r.label).map((r, i) => (
                <div key={i} className="py-3 flex items-center justify-between gap-4">
                  <span className="text-[#5C554E]">{r.label}</span>
                  <span className="font-semibold text-[#1A1715]">{r.hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Location & Parking */}
          <div className="lg:col-span-4 lg:px-10 space-y-5">
            <h3
              className="text-xl text-[#1A1715]"
              style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
            >
              Location &amp; Parking
            </h3>
            <div className="space-y-3 text-sm text-[#5C554E] leading-relaxed">
              <p className="font-semibold text-[#1A1715]">{footer.mallName}</p>
              <p>{address}</p>
              <p className="text-xs">
                Basement and courtyard parking for cars and two-wheelers off Chipledhunga Road.
              </p>
            </div>
            <div className="pt-1 flex flex-wrap gap-3">
              <a
                href={footer.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span>Google Maps</span>
                <span aria-hidden="true">↗</span>
              </a>
              <Link to="/contact" className="btn-link px-1">
                Contact →
              </Link>
            </div>
          </div>

          {/* Column 3: Floor-by-Floor Quick Guide */}
          <div className="lg:col-span-4 lg:pl-10 space-y-4">
            <div className="flex items-center justify-between">
              <h3
                className="text-xl text-[#1A1715]"
                style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
              >
                Floors
              </h3>
              <Link to="/shops/directory" className="btn-link">
                Directory →
              </Link>
            </div>

            <div className="divide-y divide-[#1A1715]/10">
              {FLOORS.map((f) => (
                <Link
                  key={f.id}
                  to={`/mall-map?floor=${f.id}`}
                  className="py-2.5 flex items-center justify-between gap-3 group no-underline hover:bg-[#F1EBE1]/70 -mx-2 px-2 rounded-sm transition-colors"
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="text-xs font-bold tracking-wider text-[#801424] w-6 flex-shrink-0">
                      {f.short}
                    </span>
                    <div className="min-w-0">
                      <span className="text-sm font-semibold text-[#1A1715] group-hover:text-[#801424] transition-colors">
                        {f.name}
                      </span>
                      <p className="text-xs text-[#5C554E] truncate">{f.note}</p>
                    </div>
                  </div>
                  <span className="text-[#5C554E] group-hover:text-[#801424] group-hover:translate-x-0.5 transition-all text-sm flex-shrink-0" aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
