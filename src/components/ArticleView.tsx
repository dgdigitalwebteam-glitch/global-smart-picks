import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Check, Copy, ExternalLink, Share2 } from 'lucide-react';
import { ARTICLES, EditorialArticle, LegalPage } from '../data/editorialData';
import { EditorialImage } from './EditorialImage';
import { useAuth } from '../context/AuthContext';

interface ArticleViewProps {
  article: EditorialArticle;
  onBackHome: () => void;
  onSelectArticle: (slug: string) => void;
  onSelectCategory: (slug: string) => void;
  onSelectLegal: (slug: LegalPage['slug']) => void;
}

export function ArticleView({
  article,
  onBackHome,
  onSelectArticle,
  onSelectCategory,
  onSelectLegal,
}: ArticleViewProps) {
  const [readProgress, setReadProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const { user, isGuideSaved, getCompletedSteps, toggleBookmark, toggleChecklistStep } =
    useAuth();
  const saved = isGuideSaved(article.slug);
  const completedSteps = getCompletedSteps(article.slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [article.slug]);

  const relatedArticles = ARTICLES.filter((a) => article.relatedSlugs.includes(a.slug));

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <article className="bg-[#FAFAF8] pb-16">
      {/* Reading Progress Bar */}
      <div className="fixed top-16 left-0 right-0 h-0.5 bg-[#E8EAED] z-30">
        <div
          className="h-full bg-[#2864E9] transition-[width] duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="mb-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#17191D]/75 hover:text-[#2864E9] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Edition
          </button>

          <a
            href={article.wpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#17191D]/60 hover:text-[#2864E9] transition-colors"
          >
            Canonical WP URL
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Article Header */}
        <header className="max-w-4xl mb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#17191D]/60 mb-3">
            <button
              type="button"
              onClick={() => onSelectCategory(article.categoryId)}
              className="font-semibold text-[#2864E9] hover:underline cursor-pointer"
            >
              {article.categoryName}
            </button>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime}</span>
            <span aria-hidden="true">·</span>
            <span>By {article.author}</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101D35] leading-[1.12] tracking-tight">
            {article.title}
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-[#17191D]/75 leading-relaxed">
            {article.subtitle}
          </p>
        </header>

        {/* Hero Featured Image */}
        <figure className="mb-12">
          <EditorialImage
            src={article.featuredImage}
            alt={article.title}
            aspectClass="aspect-[16/9]"
            className="rounded-xl border border-[#E8EAED]"
            priority
          />
          <figcaption className="mt-2.5 text-xs italic text-[#17191D]/60">
            {article.imageCaption}
          </figcaption>
        </figure>

        {/* Two-Column Reading Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Main Prose Column (65–75ch optimal reading measure) */}
          <div className="lg:col-span-8">
            <div className="max-w-[68ch] space-y-8 text-[16.5px] leading-[1.78] text-[#17191D]">
              {article.sections.map((section, idx) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="font-editorial text-2xl sm:text-[1.65rem] font-semibold text-[#101D35] mb-3 leading-snug">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className={`mb-4 text-[#17191D]/90 ${
                        idx === 0 && pIdx === 0 ? 'editorial-dropcap' : ''
                      }`}
                    >
                      {para}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="my-4 space-y-2.5 pl-5 list-disc marker:text-[#2864E9]">
                      {section.bullets.map((b) => (
                        <li key={b} className="text-[#17191D]/85">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.prosCons && (
                    <div className="my-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-5 bg-[#FFFFFF] border border-[#E8EAED] rounded-lg">
                        <h3 className="text-sm font-semibold text-[#101D35] mb-3">
                          Key Strengths to Verify
                        </h3>
                        <ul className="space-y-2 text-sm text-[#17191D]/80">
                          {section.prosCons.strengths.map((s) => (
                            <li key={s} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-[#2864E9] shrink-0 mt-0.5" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-5 bg-[#FFFFFF] border border-[#E8EAED] rounded-lg">
                        <h3 className="text-sm font-semibold text-[#101D35] mb-3">
                          Limitations &amp; Trade-Offs
                        </h3>
                        <ul className="space-y-2 text-sm text-[#17191D]/80 list-disc pl-4">
                          {section.prosCons.considerations.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {section.specTable && (
                    <div className="my-6 bg-[#FFFFFF] border border-[#E8EAED] rounded-lg overflow-hidden">
                      <div className="px-4 py-3 border-b border-[#E8EAED] bg-[#FAFAF8] text-xs font-semibold text-[#101D35]">
                        {section.specTable.caption}
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm border-collapse">
                          <thead>
                            <tr className="border-b border-[#E8EAED] text-xs font-semibold text-[#101D35]">
                              {section.specTable.headers.map((h) => (
                                <th key={h} className="py-3 px-4">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E8EAED]">
                            {section.specTable.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`py-3 px-4 ${
                                      cIdx === 0 ? 'font-medium text-[#101D35]' : 'text-[#17191D]/80'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </section>
              ))}

              {/* Decision Checklist Block */}
              <section
                id="quick-decision-checklist"
                className="p-6 bg-[#FFFFFF] border border-[#E8EAED] rounded-lg scroll-mt-24"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h2 className="font-editorial text-xl font-semibold text-[#101D35]">
                    Quick Decision Checklist
                  </h2>
                  <span className="text-xs font-mono tabular-nums text-[#17191D]/60">
                    {completedSteps.length} / {article.checklist.length} checked
                  </span>
                </div>
                <ul className="space-y-2 text-sm sm:text-base text-[#17191D]/85">
                  {article.checklist.map((item) => {
                    const checked = completedSteps.includes(item);
                    return (
                      <li key={item}>
                        <button
                          type="button"
                          onClick={() =>
                            void toggleChecklistStep(
                              article.slug,
                              article.title,
                              article.categoryName,
                              item
                            )
                          }
                          className={`w-full text-left flex items-start gap-3 px-3 py-2 rounded-md border transition-colors cursor-pointer ${
                            checked
                              ? 'bg-[#FAFAF8] border-[#2864E9]/40 text-[#101D35]'
                              : 'border-transparent hover:bg-[#FAFAF8]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 transition-colors ${
                              checked
                                ? 'bg-[#2864E9] border-[#2864E9] text-white'
                                : 'border-[#CBD2DC] bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                          </span>
                          <span className={checked ? 'line-through text-[#17191D]/55' : ''}>
                            {item}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {!user && (
                  <p className="mt-3 text-xs text-[#17191D]/60">
                    Select any item to sign in with Google and save your checklist progress.
                  </p>
                )}

                {article.providerActionLabel && (
                  <div className="mt-6 pt-5 border-t border-[#E8EAED] flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#17191D]/65">
                      Confirm current pricing, limits, and terms directly with the provider.
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectLegal('affiliate-disclosure')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#2864E9] hover:bg-[#101D35] rounded-md transition-colors cursor-pointer"
                    >
                      {article.providerActionLabel}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </section>

              {/* Affiliate Disclosure Callout (Hairline border, no thick left bar) */}
              {article.hasAffiliateContext && (
                <aside className="p-5 bg-[#FFFFFF] border border-[#E8EAED] rounded-lg text-sm text-[#17191D]/75 leading-relaxed">
                  <strong className="text-[#101D35]">Disclosure:</strong> Some articles on Global Smart Picks may include affiliate links. If we add them, we identify them clearly and explain our affiliate relationship in our{' '}
                  <button
                    type="button"
                    onClick={() => onSelectLegal('affiliate-disclosure')}
                    className="text-[#2864E9] hover:underline font-medium cursor-pointer"
                  >
                    Affiliate Disclosure
                  </button>
                  .
                </aside>
              )}
            </div>
          </div>

          {/* Sticky Table of Contents & Share Rail */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div className="bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-5">
                <h2 className="text-xs font-semibold text-[#101D35] mb-3.5">
                  Table of Contents
                </h2>
                <nav aria-label="Article sections" className="space-y-2 text-sm">
                  {article.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block text-[#17191D]/70 hover:text-[#2864E9] transition-colors py-0.5"
                    >
                      {section.heading}
                    </a>
                  ))}
                  <a
                    href="#quick-decision-checklist"
                    className="block text-[#17191D]/70 hover:text-[#2864E9] transition-colors py-0.5"
                  >
                    Quick Decision Checklist
                  </a>
                </nav>
              </div>

              <div className="bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-5 space-y-4">
                <div>
                  <h2 className="text-xs font-semibold text-[#101D35] mb-3 flex items-center gap-2">
                    <Bookmark className="w-3.5 h-3.5 text-[#2864E9]" />
                    Reading List
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      void toggleBookmark(
                        article.slug,
                        article.title,
                        article.categoryName
                      )
                    }
                    className={`w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 min-h-[40px] text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                      saved
                        ? 'bg-[#101D35] border-[#101D35] text-white'
                        : 'bg-[#FAFAF8] border-[#E8EAED] hover:border-[#2864E9] text-[#101D35]'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    {saved ? 'Saved in Reading List' : 'Save Guide'}
                  </button>
                </div>

                <div className="pt-4 border-t border-[#E8EAED]">
                  <h2 className="text-xs font-semibold text-[#101D35] mb-3 flex items-center gap-2">
                    <Share2 className="w-3.5 h-3.5 text-[#2864E9]" />
                    Share This Guide
                  </h2>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#FAFAF8] border border-[#E8EAED] hover:border-[#2864E9] rounded-md text-[#101D35] transition-colors cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2864E9]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy Link
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(article.wpUrl)}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#FAFAF8] border border-[#E8EAED] hover:border-[#2864E9] rounded-md text-[#101D35] transition-colors"
                  >
                    Email
                  </a>
                </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E8EAED]">
            <h2 className="font-editorial text-2xl font-semibold text-[#101D35] mb-6">
              Related Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((rel) => (
                <article
                  key={rel.id}
                  onClick={() => onSelectArticle(rel.slug)}
                  className="group bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-5 flex gap-4 items-center cursor-pointer hover:border-[#2864E9]/50 transition-colors"
                >
                  <EditorialImage
                    src={rel.featuredImage}
                    alt={rel.title}
                    aspectClass="aspect-[4/3]"
                    className="w-28 sm:w-36 shrink-0 rounded-md"
                  />
                  <div className="min-w-0">
                    <div className="text-xs text-[#17191D]/55 mb-1">
                      {rel.categoryName} · {rel.readingTime}
                    </div>
                    <h3 className="font-editorial text-base sm:text-lg font-semibold text-[#101D35] group-hover:text-[#2864E9] transition-colors leading-snug">
                      {rel.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
