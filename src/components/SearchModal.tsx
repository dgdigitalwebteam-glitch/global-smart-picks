import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { ARTICLES, CATEGORIES, EditorialArticle, CategoryInfo } from '../data/editorialData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectArticle: (slug: string) => void;
  onSelectCategory: (slug: string) => void;
}

export function SearchModal({
  isOpen,
  onClose,
  onSelectArticle,
  onSelectCategory,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        articles: ARTICLES.slice(0, 4),
        categories: CATEGORIES.slice(0, 4),
      };
    }
    const matchingArticles = ARTICLES.filter(
      (a: EditorialArticle) =>
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.categoryName.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q)
    );
    const matchingCategories = CATEGORIES.filter(
      (c: CategoryInfo) =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
    return { articles: matchingArticles, categories: matchingCategories };
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#101D35]/45 backdrop-blur-xs px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search Global Smart Picks"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-[#FFFFFF] border border-[#E8EAED] rounded-lg shadow-xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E8EAED]">
          <Search className="w-5 h-5 text-[#2864E9] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides, AI checklists, categories, or buying frameworks..."
            className="w-full text-sm sm:text-base text-[#17191D] placeholder:text-[#17191D]/45 focus:outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#17191D]/60 hover:text-[#101D35] hover:bg-[#FAFAF8] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#17191D]/55 mb-3">
              {query.trim() ? 'Matching Guides' : 'Recommended Reading'}
            </p>
            {results.articles.length === 0 ? (
              <p className="text-sm text-[#17191D]/65 py-2">
                No guides matched “{query}”. Try searching “AI tool”, “privacy”, “hardware”, or “workspace”.
              </p>
            ) : (
              <div className="divide-y divide-[#E8EAED]">
                {results.articles.map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => {
                      onSelectArticle(article.slug);
                      onClose();
                    }}
                    className="w-full text-left py-3 flex items-start justify-between gap-4 group cursor-pointer hover:bg-[#FAFAF8] px-2 -mx-2 rounded-md transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs text-[#17191D]/55 mb-1">
                        {article.categoryName} · {article.readingTime}
                      </div>
                      <div className="text-sm font-semibold text-[#101D35] group-hover:text-[#2864E9] transition-colors">
                        {article.title}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#17191D]/40 group-hover:text-[#2864E9] shrink-0 mt-1 transition-colors" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {results.categories.length > 0 && (
            <div className="pt-2 border-t border-[#E8EAED]">
              <p className="text-xs font-semibold text-[#17191D]/55 mb-3">Categories</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {results.categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.slug);
                      onClose();
                    }}
                    className="text-left p-3 rounded-md border border-[#E8EAED] hover:border-[#2864E9] bg-[#FAFAF8] transition-colors cursor-pointer"
                  >
                    <div className="text-sm font-semibold text-[#101D35]">{cat.name}</div>
                    <div className="text-xs text-[#17191D]/65 line-clamp-1 mt-0.5">
                      {cat.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
