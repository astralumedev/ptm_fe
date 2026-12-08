'use client';

import React, { useEffect, useState } from 'react';
import { FaFacebook, FaInstagram, FaTiktok, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiteSettings } from '@/data/models/SiteSettings';
import api from '@/services/api';
import { useBlock } from '@/content/block';
import { siteFooterBlock, useMallHours } from '@/content/blocks/site';
import { CmsLink } from '@/content/CmsLink';

const Footer: React.FC = () => {
  // Dark tones are restyled in globals.css (.ptm-footer[data-tone]) so the markup stays one version.
  const footer = useBlock(siteFooterBlock);
  const hours = useMallHours();
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSiteSettings = async () => {
      try {
        const response = await api.getSiteSettings();
        setSiteSettings(response.data[0] || null);
      } catch (error) {
        console.error('Error fetching site settings:', error);
        setSiteSettings(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSiteSettings();
  }, []);

  const rawPhones = siteSettings?.phone
    ? siteSettings.phone.split('/').map((p) => p.trim())
    : [];

  if (loading) {
    return (
      <footer
        data-tone={footer.tone || 'light'}
        className="ptm-footer relative bg-[#F1EBE1] text-[#1A1715] border-t border-[#1A1715]/12"
        style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
      >
        <div className="ptm-dhaka-trim" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="flex flex-col items-start">
            <img
              loading="lazy"
              decoding="async"
              src={footer.logoUrl}
              alt="Pokhara Trade Mall Logo"
              className="w-48 sm:w-60 md:w-64 h-auto object-contain"
            />
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer
      data-tone={footer.tone || 'light'}
      className="ptm-footer relative bg-[#F1EBE1] text-[#1A1715] border-t border-[#1A1715]/12"
      style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
    >
      <div className="ptm-dhaka-trim" aria-hidden="true" />

      <div className="pt-12 pb-[max(2rem,env(safe-area-inset-bottom))] md:py-16 px-5 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-10 md:gap-12 lg:gap-14">
          {/* Column 1: Logo & Overview */}
          <div className="col-span-2 lg:col-span-1 flex flex-col items-start">
            <img
              loading="lazy"
              decoding="async"
              src={footer.logoUrl}
              alt="Pokhara Trade Mall Logo"
              className="w-48 sm:w-56 md:w-64 h-auto object-contain"
            />
            <p className="text-xs text-[#5C554E] mt-4 leading-relaxed">
              {footer.tagline}
            </p>
            {/* Quiet Annapurna skyline mark */}
            <svg viewBox="0 0 96 16" className="w-20 h-3.5 mt-4 text-[#A6844E]/75" fill="none" aria-hidden="true">
              <path
                d="M1 15L22 5L34 10L51 1L65 9L77 6L95 15"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h4 className="font-bold text-[11px] mb-5 text-[#1A1715] tracking-[0.16em] uppercase">
              {footer.exploreTitle}
            </h4>
            <ul className="space-y-1 text-sm -my-1.5">
              {(footer.exploreLinks || [])
                .filter((l) => l && l.label)
                .map((l, i) => (
                  <li key={i}>
                    <CmsLink
                      href={l.href}
                      className="inline-block py-1.5 text-[#3D3833] hover:text-[#801424] transition-colors"
                    >
                      {l.label}
                    </CmsLink>
                  </li>
                ))}
            </ul>
          </div>

          {/* Column 3: Connect With Us */}
          <div className="col-span-2 sm:col-span-1 order-last sm:order-none">
            <h4 className="font-bold text-[11px] mb-5 text-[#1A1715] tracking-[0.16em] uppercase">
              {footer.connectTitle}
            </h4>
            <ul className="space-y-1 text-sm mb-4 -my-1.5">
              {rawPhones.map((phone, idx) => (
                <li key={idx}>
                  <a
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="group flex items-center py-1.5 text-[#3D3833] hover:text-[#801424] transition-colors"
                  >
                    <FaPhoneAlt className="w-3.5 h-3.5 mr-3 text-[#5C554E] group-hover:text-[#801424] transition-colors flex-shrink-0" />
                    <span className="leading-tight">{phone}</span>
                  </a>
                </li>
              ))}
              {siteSettings?.email && (
                <li>
                  <a
                    href={`mailto:${siteSettings.email}`}
                    className="group flex items-center py-1.5 text-[#3D3833] hover:text-[#801424] transition-colors break-all"
                  >
                    <FaEnvelope className="w-3.5 h-3.5 mr-3 text-[#5C554E] group-hover:text-[#801424] transition-colors flex-shrink-0" />
                    <span className="leading-tight">{siteSettings.email}</span>
                  </a>
                </li>
              )}
            </ul>

            <div className="flex items-center gap-2 pt-1">
              {siteSettings?.facebook && (
                <a
                  href={siteSettings.facebook}
                  className="w-10 h-10 flex items-center justify-center text-[#1A1715] hover:text-[#801424] transition-colors bg-[#FAF7F2] rounded-md border border-[#1A1715]/15"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <FaFacebook className="w-4 h-4" />
                </a>
              )}
              {siteSettings?.instagram && (
                <a
                  href={siteSettings.instagram}
                  className="w-10 h-10 flex items-center justify-center text-[#1A1715] hover:text-[#801424] transition-colors bg-[#FAF7F2] rounded-md border border-[#1A1715]/15"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <FaInstagram className="w-4 h-4" />
                </a>
              )}
              {siteSettings?.twitter && (
                <a
                  href={siteSettings.twitter}
                  className="w-10 h-10 flex items-center justify-center text-[#1A1715] hover:text-[#801424] transition-colors bg-[#FAF7F2] rounded-md border border-[#1A1715]/15"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                >
                  <FaXTwitter className="w-4 h-4" />
                </a>
              )}
              {siteSettings?.tiktok && (
                <a
                  href={siteSettings.tiktok}
                  className="w-10 h-10 flex items-center justify-center text-[#1A1715] hover:text-[#801424] transition-colors bg-[#FAF7F2] rounded-md border border-[#1A1715]/15"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                >
                  <FaTiktok className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Column 4: Mall Timings */}
          <div>
            <h4 className="font-bold text-[11px] mb-5 text-[#1A1715] tracking-[0.16em] uppercase">
              {footer.timingsTitle}
            </h4>
            <div className="space-y-3.5 text-sm">
              {(hours.rows || [])
                .filter((r) => r && r.label)
                .map((r, i) => (
                  <div key={i}>
                    <span className="text-[11px] text-[#5C554E] uppercase tracking-wider block mb-0.5">
                      {r.label}
                    </span>
                    <span className="text-[#1A1715] font-medium">{r.hours}</span>
                  </div>
                ))}
            </div>
          </div>

          {/* Column 5: Find Us */}
          <div className="col-span-2 sm:col-span-1">
            <h4 className="font-bold text-[11px] mb-5 text-[#1A1715] tracking-[0.16em] uppercase">
              {footer.findUsTitle}
            </h4>
            <div className="text-sm text-[#3D3833] space-y-1.5 mb-5">
              <p className="font-semibold text-[#1A1715]">{footer.mallName}</p>
              <p className="text-xs leading-relaxed text-[#5C554E]">
                {siteSettings?.address}
              </p>
            </div>

            <a
              href={footer.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center text-xs font-semibold text-[#1A1715] hover:text-[#801424] transition-colors bg-[#FAF7F2] px-4 py-2.5 rounded-md border border-[#1A1715]/15"
            >
              <FaMapMarkerAlt className="w-3.5 h-3.5 mr-2 text-[#801424]" />
              {footer.mapsLabel}
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-[#1A1715]/12 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-[#5C554E]">
          <p className="text-center">
            {(footer.copyright || '').split('{year}').join(String(new Date().getFullYear()))}
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 mt-2 md:mt-0">
            {(footer.bottomLinks || [])
              .filter((l) => l && l.label)
              .map((l, i) => (
                <CmsLink key={i} href={l.href} className="py-2 hover:text-[#801424] transition-colors">
                  {l.label}
                </CmsLink>
              ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
