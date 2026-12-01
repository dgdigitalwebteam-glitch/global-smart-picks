import { useEffect } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { LEGAL_PAGES, LegalPage } from '../data/editorialData';

interface InfoPageViewProps {
  slug: LegalPage['slug'];
  onBackHome: () => void;
  onSelectLegal: (slug: LegalPage['slug']) => void;
}

export function InfoPageView({
  slug,
  onBackHome,
  onSelectLegal,
}: InfoPageViewProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  const page = LEGAL_PAGES[slug];
  const allPages = Object.values(LEGAL_PAGES);

  return (
    <div className="bg-[#FAFAF8] pb-16">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="flex items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#17191D]/75 hover:text-[#2864E9] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Edition
          </button>

          <a
            href={page.wpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#17191D]/60 hover:text-[#2864E9]"
          >
            Live WP Page
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex flex-wrap gap-2 pb-8 border-b border-[#E8EAED]">
          {allPages.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => onSelectLegal(p.slug)}
              className={`px-3.5 py-2 min-h-[40px] rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                p.slug === page.slug
                  ? 'bg-[#101D35] text-white'
                  : 'bg-[#FFFFFF] text-[#17191D]/75 border border-[#E8EAED] hover:border-[#2864E9]'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>

        <div className="mt-10 bg-[#FFFFFF] border border-[#E8EAED] rounded-xl p-6 sm:p-10">
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D35]">
            {page.title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#17191D]/70 leading-relaxed pb-6 border-b border-[#E8EAED]">
            {page.subtitle}
          </p>

          <div className="mt-8 space-y-7 max-w-[68ch] text-[16px] leading-[1.75] text-[#17191D]/85">
            {page.blocks.map((block, idx) => (
              <section key={idx} className="space-y-3">
                {block.heading && (
                  <h2 className="font-editorial text-2xl font-semibold text-[#101D35]">
                    {block.heading}
                  </h2>
                )}
                {block.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
                {block.bullets && (
                  <ul className="list-disc pl-5 space-y-2 marker:text-[#2864E9]">
                    {block.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
