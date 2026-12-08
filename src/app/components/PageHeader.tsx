'use client';

import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { arizonaFlare } from '../fonts';

export interface PageHeaderTab {
  id: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeaderProps {
  title: string;
  subtitle?: React.ReactNode;
  badge?: string;
  breadcrumbs?: BreadcrumbItem[];
  tabs?: PageHeaderTab[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  align?: 'center' | 'left';
  className?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  breadcrumbs,
  tabs,
  activeTab,
  onTabChange,
  align = 'center',
  className = '',
}) => {
  const isLeft = align === 'left';
  const tabsRef = useRef<HTMLDivElement>(null);

  // On phones the tabs scroll sideways; keep the active one in view.
  useEffect(() => {
    const el = tabsRef.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    const row = tabsRef.current;
    if (!el || !row || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <section
      className={`relative w-full overflow-hidden bg-[#F1EBE1] border-b border-[#1A1715]/10 pt-6 pb-8 md:pt-12 md:pb-14 ${className}`}
      style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Optional Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className={`mb-3 md:mb-4 flex items-center text-xs text-[#5C554E] ${
              isLeft ? 'justify-start' : 'justify-center'
            }`}
          >
            <ol className="flex items-center gap-x-2 min-w-0 max-w-full">
              <li>
                <Link to="/" className="inline-block py-1.5 hover:text-[#801424] transition-colors font-medium">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb, idx) => (
                <li key={idx} className="flex items-center gap-x-2 min-w-0">
                  <span className="text-[#1A1715]/25">/</span>
                  {crumb.href ? (
                    <Link
                      to={crumb.href}
                      className="inline-block py-1.5 whitespace-nowrap hover:text-[#801424] transition-colors font-medium"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      className="text-[#1A1715] font-semibold truncate max-w-[46vw] sm:max-w-md"
                      aria-current="page"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Header Content Container */}
        <div className={`flex flex-col ${isLeft ? 'items-start text-left' : 'items-center text-center'}`}>
          {/* Main Title with Arizona Flare Font (Title Case, Editorial Tracking) */}
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-[-0.02em] text-[#1A1715] leading-[1.08] ${arizonaFlare.className}`}
            style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
          >
            {title}
          </h1>

          {/* Optional Subtitle */}
          {subtitle && (
            <p className="max-w-2xl text-sm sm:text-base text-[#5C554E] leading-relaxed mt-3.5">
              {subtitle}
            </p>
          )}

          {/* Optional Tabs / Filter Navigation */}
          {tabs && tabs.length > 0 && (
            <div
              ref={tabsRef}
              role="tablist"
              className="m-chips self-stretch sm:self-auto mt-6 sm:mt-8 sm:max-w-full flex flex-wrap items-center justify-center gap-2 sm:p-1.5 sm:bg-[#FAF7F2] sm:rounded-md sm:border sm:border-[#1A1715]/12"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onTabChange && onTabChange(tab.id)}
                    className={`flex items-center gap-2 h-10 px-4 sm:h-auto sm:px-4 sm:py-2 rounded-md text-xs sm:text-[13px] font-semibold tracking-wide whitespace-nowrap border sm:border-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#801424] border-[#801424] text-[#FAF7F2]'
                        : 'bg-[#FAF7F2] border-[#1A1715]/15 text-[#5C554E] hover:text-[#1A1715] hover:bg-[#FAF7F2]/80 sm:bg-transparent'
                    }`}
                  >
                    {tab.icon && <span className="text-sm">{tab.icon}</span>}
                    <span>{tab.label}</span>
                    {typeof tab.count === 'number' && (
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm ${
                          isActive ? 'bg-white/20 text-white' : 'bg-[#E6DDD0] text-[#1A1715]'
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PageHeader;
