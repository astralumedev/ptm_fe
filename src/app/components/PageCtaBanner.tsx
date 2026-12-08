import type { ReactNode } from 'react';

export interface PageCtaBannerProps {
  heading: ReactNode;
  text?: string;
  meta?: ReactNode;
  actions: ReactNode;
  children?: ReactNode;
  className?: string;
}

/**
 * Shared dark-espresso closing CTA banner matching the Shop page's 12-column card.
 */
export default function PageCtaBanner({
  heading,
  text,
  meta,
  actions,
  children,
  className = '',
}: PageCtaBannerProps) {
  return (
    <div
      className={`bg-[#1E1916] text-[#FAF7F2] rounded-md p-8 sm:p-10 md:p-12 border border-[#A6844E]/25 ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#FAF7F2] leading-tight tracking-[-0.015em]"
            style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
          >
            {heading}
          </h2>
          {text && (
            <p className="text-sm sm:text-base text-[#FAF7F2]/80 leading-relaxed max-w-2xl">
              {text}
            </p>
          )}
          {meta}
        </div>

        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
          {actions}
        </div>
      </div>

      {children}
    </div>
  );
}
