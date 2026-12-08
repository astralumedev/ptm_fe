import NavigationBar from '../app/components/NavigationBar';
import Footer from '../app/components/Footer';
import { useBlock } from '../content/block';
import { notFoundBlock } from '../content/blocks/seo';
import { CmsLink } from '../content/CmsLink';
import { usePageMeta } from '../content/seo';

export default function NotFoundPage() {
  const c = useBlock(notFoundBlock);
  usePageMeta({ title: c.title });

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1A1715]">
      <NavigationBar />
      <main className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="max-w-xl text-center">
          <p
            className="text-[#801424] font-semibold tracking-[0.22em] text-xs uppercase mb-3"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
          >
            Error 404
          </p>
          <h1 className="text-3xl sm:text-5xl font-normal text-[#1A1715] tracking-[-0.02em] mb-4 font-arizona-flare">
            {c.title}
          </h1>
          <div className="w-12 h-px bg-[#1A1715]/20 mx-auto mb-5" aria-hidden="true" />
          {c.message && (
            <p
              className="text-[#5C554E] leading-relaxed mb-8"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}
            >
              {c.message}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {c.primaryLabel && (
              <CmsLink href={c.primaryLink || '/'} className="btn-primary">
                <span>{c.primaryLabel}</span>
              </CmsLink>
            )}
            {c.secondaryLabel && (
              <CmsLink href={c.secondaryLink} className="btn-secondary">
                <span>{c.secondaryLabel}</span>
              </CmsLink>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
