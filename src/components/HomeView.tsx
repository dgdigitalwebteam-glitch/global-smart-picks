import { FormEvent, useState } from 'react';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import {
  ARTICLES,
  CATEGORIES,
  COMPARISON_FRAMEWORKS,
  IMAGES,
  LegalPage,
} from '../data/editorialData';
import { EditorialImage } from './EditorialImage';
import { useAuth } from '../context/AuthContext';

interface HomeViewProps {
  onSelectArticle: (slug: string) => void;
  onSelectCategory: (slug: string) => void;
  onOpenCompare: () => void;
  onOpenWordPressKit: () => void;
  onSelectLegal: (slug: LegalPage['slug']) => void;
}

export function HomeView({
  onSelectArticle,
  onSelectCategory,
  onOpenCompare,
  onOpenWordPressKit,
  onSelectLegal,
}: HomeViewProps) {
  const { subscribeNewsletter } = useAuth();
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [activeComparisonId, setActiveComparisonId] = useState<string>(
    COMPARISON_FRAMEWORKS[0].id
  );
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<
    'idle' | 'submitting' | 'error' | 'subscribed'
  >('idle');
  const [newsletterErrorMsg, setNewsletterErrorMsg] = useState<string>('');

  const leadArticle = ARTICLES[0];
  const trendingArticles = ARTICLES.slice(1, 3);
  const editorsChoiceArticles = ARTICLES.slice(2, 4);

  const filteredLatest =
    activeCategoryFilter === 'all'
      ? ARTICLES
      : ARTICLES.filter((a) => a.categoryId === activeCategoryFilter);

  const activeComparison =
    COMPARISON_FRAMEWORKS.find((c) => c.id === activeComparisonId) ?? COMPARISON_FRAMEWORKS[0];

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!cleaned || !cleaned.includes('@') || !cleaned.includes('.')) {
      setNewsletterErrorMsg('Please enter a valid email address before subscribing.');
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('submitting');
    setNewsletterErrorMsg('');
    try {
      await subscribeNewsletter(cleaned, 'homepage-dispatch');
      setNewsletterStatus('subscribed');
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterErrorMsg(
        err instanceof Error ? err.message : 'Unable to save subscription right now.'
      );
      setNewsletterStatus('error');
    }
  };

  return (
    <div className="bg-[#FAFAF8]">
      {/* Featured Editorial Hero + Large Featured Article */}
      <section className="border-b border-[#E8EAED]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold tracking-wide text-[#2864E9] mb-3">
              Global Smart Picks · Independent Consumer &amp; Technology Publication
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#101D35]">
              Discover Better. Choose Smarter.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#17191D]/75 leading-relaxed max-w-2xl">
              Practical guides, honest comparisons, and structured verification checklists for technology, AI tools, smart shopping, home living, and modern business.
            </p>
          </div>

          <article
            onClick={() => onSelectArticle(leadArticle.slug)}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch bg-[#FFFFFF] border border-[#E8EAED] rounded-xl p-4 sm:p-6 cursor-pointer hover:border-[#2864E9]/40 transition-colors"
          >
            <div className="lg:col-span-7">
              <EditorialImage
                src={leadArticle.featuredImage}
                alt={leadArticle.title}
                aspectClass="aspect-[16/9] lg:h-full"
                className="rounded-lg"
                priority
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between py-1">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#17191D]/60 mb-3">
                  <span className="font-semibold text-[#2864E9]">Featured Guide</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.categoryName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.readingTime}</span>
                </div>

                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#101D35] leading-tight group-hover:text-[#2864E9] transition-colors">
                  {leadArticle.title}
                </h2>

                <p className="mt-3 text-sm sm:text-base text-[#17191D]/75 leading-relaxed">
                  {leadArticle.excerpt}
                </p>

                <div className="mt-5 pt-5 border-t border-[#E8EAED]">
                  <p className="text-xs font-semibold text-[#101D35] mb-2">
                    What this live guide covers:
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#17191D]/75">
                    {leadArticle.checklist.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#2864E9] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E8EAED] flex items-center justify-between gap-4">
                <span className="text-xs text-[#17191D]/60">
                  By {leadArticle.author}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2864E9] group-hover:translate-x-0.5 transition-transform">
                  Read full guide
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Trending Picks & Editor's Choice */}
      <section className="border-b border-[#E8EAED] bg-[#FFFFFF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Trending Picks */}
            <div className="lg:col-span-7">
              <div className="flex items-baseline justify-between border-b border-[#E8EAED] pb-3 mb-6">
                <h2 className="font-editorial text-2xl font-semibold text-[#101D35]">
                  Trending Picks
                </h2>
                <span className="text-xs text-[#17191D]/60">
                  Most referenced decision frameworks
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {trendingArticles.map((article) => (
                  <article
                    key={article.id}
                    onClick={() => onSelectArticle(article.slug)}
                    className="group cursor-pointer flex flex-col"
                  >
                    <EditorialImage
                      src={article.featuredImage}
                      alt={article.title}
                      aspectClass="aspect-[4/3]"
                      className="rounded-lg mb-4 border border-[#E8EAED]"
                    />
                    <div className="text-xs text-[#17191D]/60 mb-1.5">
                      {article.categoryName} · {article.readingTime}
                    </div>
                    <h3 className="font-editorial text-lg font-semibold text-[#101D35] leading-snug group-hover:text-[#2864E9] transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#17191D]/70 line-clamp-2 leading-relaxed">
                      {article.subtitle}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Editor's Choice */}
            <div className="lg:col-span-5 lg:border-l lg:border-[#E8EAED] lg:pl-10">
              <div className="flex items-baseline justify-between border-b border-[#E8EAED] pb-3 mb-6">
                <h2 className="font-editorial text-2xl font-semibold text-[#101D35]">
                  Editor’s Choice
                </h2>
                <button
                  type="button"
                  onClick={() => onSelectLegal('about')}
                  className="text-xs font-medium text-[#2864E9] hover:underline cursor-pointer"
                >
                  How we evaluate
                </button>
              </div>

              <div className="divide-y divide-[#E8EAED]">
                {editorsChoiceArticles.map((article, idx) => (
                  <article
                    key={article.id}
                    onClick={() => onSelectArticle(article.slug)}
                    className="group py-5 first:pt-0 last:pb-0 cursor-pointer"
                  >
                    <div className="text-xs text-[#17191D]/55 mb-1.5">
                      0{idx + 1}. {article.categoryName} · {article.publishedAt}
                    </div>
                    <h3 className="font-editorial text-lg font-semibold text-[#101D35] group-hover:text-[#2864E9] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#17191D]/70 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </article>
                ))}

                <div className="pt-5">
                  <div className="p-4 rounded-lg bg-[#FAFAF8] border border-[#E8EAED]">
                    <p className="text-xs font-semibold text-[#101D35]">
                      Editorial Commitment
                    </p>
                    <p className="mt-1 text-xs text-[#17191D]/70 leading-relaxed">
                      We never publish fabricated scores, invented prices, or unverified test claims. Always verify current provider terms directly before subscribing or purchasing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles Grid + 8-Category Filter */}
      <section className="border-b border-[#E8EAED]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#101D35]">
                Latest Articles &amp; Guides
              </h2>
              <p className="mt-1.5 text-sm text-[#17191D]/70">
                Filter by editorial desk or open any category archive.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectCategory(CATEGORIES[0].slug)}
              className="text-sm font-medium text-[#2864E9] hover:underline self-start md:self-auto cursor-pointer"
            >
              Browse all 8 category hubs →
            </button>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter articles by category"
            className="flex flex-wrap items-center gap-2 pb-8"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategoryFilter === 'all'}
              onClick={() => setActiveCategoryFilter('all')}
              className={`px-3.5 py-2 min-h-[40px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategoryFilter === 'all'
                  ? 'bg-[#101D35] text-white'
                  : 'bg-[#FFFFFF] text-[#17191D]/75 border border-[#E8EAED] hover:border-[#101D35]/40'
              }`}
            >
              All Desks
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategoryFilter === cat.id}
                onClick={() => setActiveCategoryFilter(cat.id)}
                className={`px-3.5 py-2 min-h-[40px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategoryFilter === cat.id
                    ? 'bg-[#2864E9] text-white'
                    : 'bg-[#FFFFFF] text-[#17191D]/75 border border-[#E8EAED] hover:border-[#2864E9]/50'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {filteredLatest.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-8 text-center">
              <p className="text-sm text-[#17191D]/75 mb-4">
                This category archive is configured and ready for new WordPress posts. Open its category hub to inspect its editorial criteria and SEO taxonomy.
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory(activeCategoryFilter)}
                className="px-4 py-2 text-sm font-medium bg-[#2864E9] text-white rounded-md hover:bg-[#101D35] transition-colors cursor-pointer"
              >
                Open Category Archive Template
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredLatest.map((article) => (
                <article
                  key={article.id}
                  onClick={() => onSelectArticle(article.slug)}
                  className="group bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-4 flex flex-col justify-between cursor-pointer hover:border-[#2864E9]/50 transition-colors"
                >
                  <div>
                    <EditorialImage
                      src={article.featuredImage}
                      alt={article.title}
                      aspectClass="aspect-[4/3]"
                      className="rounded-md mb-4"
                    />
                    <div className="text-xs text-[#17191D]/60 mb-2">
                      {article.categoryName} · {article.publishedAt} · {article.readingTime}
                    </div>
                    <h3 className="font-editorial text-xl font-semibold text-[#101D35] leading-snug group-hover:text-[#2864E9] transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#17191D]/70 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#E8EAED] flex items-center justify-between text-xs">
                    <span className="text-[#17191D]/60">{article.author}</span>
                    <span className="font-semibold text-[#2864E9] inline-flex items-center gap-1">
                      Read guide
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Editorial Desks: Technology & AI · Smart Shopping · Lifestyle & Home */}
      <section className="border-b border-[#E8EAED] bg-[#FFFFFF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Technology & AI */}
            <div className="p-6 rounded-lg bg-[#FAFAF8] border border-[#E8EAED] flex flex-col justify-between">
              <div>
                <EditorialImage
                  src={IMAGES.aiStudio}
                  alt="Technology and AI editorial desk"
                  aspectClass="aspect-[4/3]"
                  className="rounded-md mb-5"
                />
                <p className="text-xs font-semibold text-[#2864E9] mb-1.5">
                  Technology &amp; AI
                </p>
                <h3 className="font-editorial text-xl font-semibold text-[#101D35]">
                  Practical Software &amp; AI Assessment
                </h3>
                <p className="mt-2 text-sm text-[#17191D]/70 leading-relaxed">
                  Evaluate task fit, API/usage billing caps, data retention terms, and cross-platform export portability before adopting new digital workflows.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('ai-innovation')}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#101D35] hover:text-[#2864E9] transition-colors cursor-pointer"
              >
                Explore AI &amp; Innovation
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Smart Shopping */}
            <div className="p-6 rounded-lg bg-[#FAFAF8] border border-[#E8EAED] flex flex-col justify-between">
              <div>
                <EditorialImage
                  src={IMAGES.smartObjects}
                  alt="Smart shopping everyday hardware"
                  aspectClass="aspect-[4/3]"
                  className="rounded-md mb-5"
                />
                <p className="text-xs font-semibold text-[#2864E9] mb-1.5">
                  Smart Shopping
                </p>
                <h3 className="font-editorial text-xl font-semibold text-[#101D35]">
                  Specs, Warranties &amp; Lifecycle Value
                </h3>
                <p className="mt-2 text-sm text-[#17191D]/70 leading-relaxed">
                  Verify replaceable wear parts, authorized service support, return terms, and real recurring costs before selecting everyday hardware.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('smart-shopping')}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#101D35] hover:text-[#2864E9] transition-colors cursor-pointer"
              >
                Explore Smart Shopping
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Lifestyle & Home */}
            <div className="p-6 rounded-lg bg-[#FAFAF8] border border-[#E8EAED] flex flex-col justify-between">
              <div>
                <EditorialImage
                  src={IMAGES.homeLiving}
                  alt="Lifestyle and calm home office design"
                  aspectClass="aspect-[4/3]"
                  className="rounded-md mb-5"
                />
                <p className="text-xs font-semibold text-[#2864E9] mb-1.5">
                  Home &amp; Lifestyle
                </p>
                <h3 className="font-editorial text-xl font-semibold text-[#101D35]">
                  Workspaces, Acoustics &amp; Daily Living
                </h3>
                <p className="mt-2 text-sm text-[#17191D]/70 leading-relaxed">
                  Measure room geometry, natural glare, ergonomic adjustability ranges, and repairable materials for calmer home environments.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('home-lifestyle')}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#101D35] hover:text-[#2864E9] transition-colors cursor-pointer"
              >
                Explore Home &amp; Lifestyle
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Product Comparison Workbench */}
      <section className="border-b border-[#E8EAED]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#2864E9] mb-2">
                Comparison Workbench
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#101D35]">
                Side-by-Side Decision Matrices
              </h2>
              <p className="mt-1.5 text-sm text-[#17191D]/70 max-w-2xl">
                Compare option tiers across workflow fit, pricing structure, privacy controls, and trade-offs. Always verify current pricing directly with providers.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCompare}
              className="px-4 py-2 text-sm font-medium text-[#101D35] bg-[#FFFFFF] border border-[#E8EAED] hover:border-[#2864E9] rounded-md transition-colors self-start md:self-auto cursor-pointer"
            >
              Open Full Comparison Hub
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {COMPARISON_FRAMEWORKS.map((framework) => (
              <button
                key={framework.id}
                type="button"
                onClick={() => setActiveComparisonId(framework.id)}
                className={`px-4 py-2 min-h-[40px] rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  activeComparisonId === framework.id
                    ? 'bg-[#101D35] text-white'
                    : 'bg-[#FFFFFF] text-[#17191D]/75 border border-[#E8EAED] hover:border-[#101D35]/40'
                }`}
              >
                {framework.title}
              </button>
            ))}
          </div>

          <div className="bg-[#FFFFFF] border border-[#E8EAED] rounded-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E8EAED] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-editorial text-lg font-semibold text-[#101D35]">
                  {activeComparison.title}
                </h3>
                <p className="text-xs text-[#17191D]/65 mt-0.5">{activeComparison.subtitle}</p>
              </div>
              <span className="text-xs font-mono text-[#17191D]/55 shrink-0">
                {activeComparison.lastUpdated}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#FAFAF8] border-b border-[#E8EAED] text-xs font-semibold text-[#101D35]">
                    <th className="py-3.5 px-5">Option Tier</th>
                    <th className="py-3.5 px-5">Best Suited For</th>
                    <th className="py-3.5 px-5">Billing &amp; Cost Model</th>
                    <th className="py-3.5 px-5">Privacy &amp; Data Control</th>
                    <th className="py-3.5 px-5">Verify Before Buying</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EAED]">
                  {activeComparison.rows.map((row) => (
                    <tr key={row.optionType} className="hover:bg-[#FAFAF8]/70 transition-colors">
                      <td className="py-4 px-5 font-semibold text-[#101D35] whitespace-nowrap">
                        {row.optionType}
                      </td>
                      <td className="py-4 px-5 text-[#17191D]/80">{row.bestSuitedFor}</td>
                      <td className="py-4 px-5 text-[#17191D]/75">{row.pricingModel}</td>
                      <td className="py-4 px-5 text-[#17191D]/75">{row.privacyControl}</td>
                      <td className="py-4 px-5 text-[#2864E9] font-medium">
                        {row.verifyBeforeBuying}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* WordPress.com Deployment Callout + Newsletter */}
      <section className="py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Newsletter */}
          <div className="lg:col-span-7 bg-[#101D35] text-white rounded-xl p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#24B8D5] mb-2">
                Editorial Dispatch
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-tight text-white">
                Smarter buying frameworks, delivered cleanly.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Receive new practical checklists, technology evaluations, and consumer comparison templates when published. No promotional clutter.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="mt-7 space-y-3" noValidate>
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                  }}
                  placeholder="you@example.com"
                  className="flex-1 px-4 py-3 min-h-[44px] rounded-md bg-white/10 border border-white/20 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-[#24B8D5]"
                />
                <button
                  type="submit"
                  disabled={newsletterStatus === 'submitting'}
                  className="px-6 py-3 min-h-[44px] rounded-md bg-[#2864E9] hover:bg-[#24B8D5] hover:text-[#101D35] disabled:opacity-60 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {newsletterStatus === 'submitting' ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>
              {newsletterStatus === 'error' && (
                <p className="text-xs text-amber-300" role="alert">
                  {newsletterErrorMsg}
                </p>
              )}
              {newsletterStatus === 'subscribed' && (
                <p className="text-xs text-[#24B8D5]" role="status">
                  You are subscribed to Global Smart Picks Editorial Dispatch.
                </p>
              )}
            </form>
          </div>

          {/* WordPress.com Migration Kit Card */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E8EAED] rounded-xl p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#2864E9] mb-2">
                WordPress.com Ready
              </p>
              <h2 className="font-editorial text-2xl font-semibold text-[#101D35] leading-tight">
                Deploy This Redesign to WordPress.com
              </h2>
              <p className="mt-3 text-sm text-[#17191D]/75 leading-relaxed">
                Includes a downloadable installable Block Theme (.zip) for Business/Creator plans plus copy-paste Gutenberg Block Patterns and Global Styles compatible with Free, Personal, and Premium WordPress.com plans.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E8EAED] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenWordPressKit}
                className="px-4 py-2.5 min-h-[44px] rounded-md bg-[#2864E9] hover:bg-[#101D35] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Open WordPress Kit &amp; .ZIP
              </button>
              <a
                href="https://globalsmartpicks2.wordpress.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-md border border-[#E8EAED] hover:border-[#101D35] text-sm font-medium text-[#101D35] transition-colors"
              >
                Visit Live Site
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
