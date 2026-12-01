import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { ARTICLES, CATEGORIES, CategoryInfo } from '../data/editorialData';
import { EditorialImage } from './EditorialImage';

interface CategoryViewProps {
  selectedSlug: string;
  onSelectCategory: (slug: string) => void;
  onSelectArticle: (slug: string) => void;
  onBackHome: () => void;
}

export function CategoryView({
  selectedSlug,
  onSelectCategory,
  onSelectArticle,
  onBackHome,
}: CategoryViewProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [selectedSlug]);

  const activeCategory: CategoryInfo =
    CATEGORIES.find((c) => c.slug === selectedSlug) ?? CATEGORIES[0];

  const categoryArticles = ARTICLES.filter(
    (a) => a.categoryId === activeCategory.id
  );

  return (
    <div className="bg-[#FAFAF8] pb-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#17191D]/75 hover:text-[#2864E9] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Edition
        </button>

        {/* Category Navigation Tabs */}
        <div className="flex flex-wrap gap-2 pb-8 border-b border-[#E8EAED]">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.slug)}
              className={`px-3.5 py-2 min-h-[40px] rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                cat.slug === activeCategory.slug
                  ? 'bg-[#101D35] text-white'
                  : 'bg-[#FFFFFF] text-[#17191D]/75 border border-[#E8EAED] hover:border-[#2864E9]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Category Masthead */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-10 border-b border-[#E8EAED] items-center">
          <div className="lg:col-span-7">
            <div className="text-xs text-[#17191D]/60 mb-2 font-mono">
              Category Archive · Legacy WP Slug: {activeCategory.legacyWpSlug}
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101D35]">
              {activeCategory.name}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#17191D]/75 leading-relaxed max-w-2xl">
              {activeCategory.description}
            </p>
            <p className="mt-3 text-sm text-[#17191D]/65">
              <strong className="text-[#101D35]">Editorial Focus:</strong>{' '}
              {activeCategory.editorialScope}
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-6">
            <h2 className="text-xs font-semibold text-[#2864E9] mb-3">
              Category Evaluation Standards
            </h2>
            <ul className="space-y-2.5 text-sm text-[#17191D]/80">
              {activeCategory.evaluationCriteria.map((criterion) => (
                <li key={criterion} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2864E9] shrink-0 mt-0.5" />
                  <span>{criterion}</span>
                </li>
              ))}
            </ul>
          </div>
        </header>

        {/* Category Articles Grid */}
        <section className="pt-10">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="font-editorial text-2xl font-semibold text-[#101D35]">
              Published Guides in {activeCategory.name}
            </h2>
            <span className="text-xs font-mono tabular-nums text-[#17191D]/60">
              {categoryArticles.length} {categoryArticles.length === 1 ? 'article' : 'articles'}
            </span>
          </div>

          {categoryArticles.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-8">
              <h3 className="font-editorial text-xl font-semibold text-[#101D35]">
                Ready for New WordPress Posts
              </h3>
              <p className="mt-2 text-sm text-[#17191D]/75 max-w-2xl leading-relaxed">
                This archive template preserves the WordPress category taxonomy ({activeCategory.legacyWpSlug}). In your WordPress Admin under Posts → Add New, assign the “{activeCategory.name}” category and your articles will automatically populate this grid.
              </p>
              <div className="mt-6 pt-5 border-t border-[#E8EAED]">
                <p className="text-xs font-semibold text-[#101D35] mb-3">
                  Recommended Cross-Category Guides
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ARTICLES.slice(0, 2).map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => onSelectArticle(a.slug)}
                      className="text-left p-4 rounded-md border border-[#E8EAED] hover:border-[#2864E9] bg-[#FAFAF8] transition-colors cursor-pointer"
                    >
                      <div className="text-xs text-[#17191D]/55 mb-1">
                        {a.categoryName} · {a.readingTime}
                      </div>
                      <div className="font-editorial text-base font-semibold text-[#101D35]">
                        {a.title}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {categoryArticles.map((article) => (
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
                      {article.publishedAt} · {article.readingTime}
                    </div>
                    <h3 className="font-editorial text-xl font-semibold text-[#101D35] group-hover:text-[#2864E9] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#17191D]/70 leading-relaxed">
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
        </section>
      </div>
    </div>
  );
}
