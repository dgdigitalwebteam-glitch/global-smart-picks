import { useEffect, useState } from 'react';
import { ARTICLES, CATEGORIES, LegalPage } from './data/editorialData';
import { Header, NavSection } from './components/Header';
import { SearchModal } from './components/SearchModal';
import { HomeView } from './components/HomeView';
import { ArticleView } from './components/ArticleView';
import { CategoryView } from './components/CategoryView';
import { ComparisonView } from './components/ComparisonView';
import { WordPressKitView } from './components/WordPressKitView';
import { InfoPageView } from './components/InfoPageView';
import { ReadingListView } from './components/ReadingListView';
import { Footer } from './components/Footer';

type RouteState =
  | { type: 'home' }
  | { type: 'article'; slug: string }
  | { type: 'category'; slug: string }
  | { type: 'compare' }
  | { type: 'saved' }
  | { type: 'wp-kit' }
  | { type: 'legal'; slug: LegalPage['slug'] };

export default function App() {
  const [route, setRoute] = useState<RouteState>({ type: 'home' });
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const activeNavSection: NavSection =
    route.type === 'category'
      ? 'categories'
      : route.type === 'compare'
      ? 'compare'
      : route.type === 'saved'
      ? 'saved'
      : route.type === 'wp-kit'
      ? 'wp-kit'
      : 'home';

  const handleNavSection = (section: NavSection) => {
    if (section === 'home') setRoute({ type: 'home' });
    else if (section === 'categories')
      setRoute({ type: 'category', slug: CATEGORIES[0].slug });
    else if (section === 'compare') setRoute({ type: 'compare' });
    else if (section === 'saved') setRoute({ type: 'saved' });
    else if (section === 'wp-kit') setRoute({ type: 'wp-kit' });
  };

  const currentArticle =
    route.type === 'article'
      ? ARTICLES.find((a) => a.slug === route.slug) ?? ARTICLES[0]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#17191D]">
      <Header
        activeSection={activeNavSection}
        onNavigate={handleNavSection}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        {route.type === 'home' && (
          <HomeView
            onSelectArticle={(slug) => setRoute({ type: 'article', slug })}
            onSelectCategory={(slug) => setRoute({ type: 'category', slug })}
            onOpenCompare={() => setRoute({ type: 'compare' })}
            onOpenWordPressKit={() => setRoute({ type: 'wp-kit' })}
            onSelectLegal={(slug) => setRoute({ type: 'legal', slug })}
          />
        )}

        {route.type === 'article' && currentArticle && (
          <ArticleView
            article={currentArticle}
            onBackHome={() => setRoute({ type: 'home' })}
            onSelectArticle={(slug) => setRoute({ type: 'article', slug })}
            onSelectCategory={(slug) => setRoute({ type: 'category', slug })}
            onSelectLegal={(slug) => setRoute({ type: 'legal', slug })}
          />
        )}

        {route.type === 'category' && (
          <CategoryView
            selectedSlug={route.slug}
            onSelectCategory={(slug) => setRoute({ type: 'category', slug })}
            onSelectArticle={(slug) => setRoute({ type: 'article', slug })}
            onBackHome={() => setRoute({ type: 'home' })}
          />
        )}

        {route.type === 'compare' && (
          <ComparisonView
            onBackHome={() => setRoute({ type: 'home' })}
            onSelectArticle={(slug) => setRoute({ type: 'article', slug })}
            onSelectLegal={(slug) => setRoute({ type: 'legal', slug })}
          />
        )}

        {route.type === 'saved' && (
          <ReadingListView
            onBackHome={() => setRoute({ type: 'home' })}
            onSelectArticle={(slug) => setRoute({ type: 'article', slug })}
          />
        )}

        {route.type === 'wp-kit' && (
          <WordPressKitView onBackHome={() => setRoute({ type: 'home' })} />
        )}

        {route.type === 'legal' && (
          <InfoPageView
            slug={route.slug}
            onBackHome={() => setRoute({ type: 'home' })}
            onSelectLegal={(slug) => setRoute({ type: 'legal', slug })}
          />
        )}
      </main>

      <Footer
        onNavigateSection={handleNavSection}
        onSelectCategory={(slug) => setRoute({ type: 'category', slug })}
        onSelectLegal={(slug) => setRoute({ type: 'legal', slug })}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectArticle={(slug) => setRoute({ type: 'article', slug })}
        onSelectCategory={(slug) => setRoute({ type: 'category', slug })}
      />
    </div>
  );
}
