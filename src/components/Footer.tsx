import { CATEGORIES, LegalPage } from '../data/editorialData';
import { NavSection } from './Header';

interface FooterProps {
  onNavigateSection: (section: NavSection) => void;
  onSelectCategory: (slug: string) => void;
  onSelectLegal: (slug: LegalPage['slug']) => void;
}

export function Footer({
  onNavigateSection,
  onSelectCategory,
  onSelectLegal,
}: FooterProps) {
  return (
    <footer className="bg-[#101D35] text-white border-t border-[#101D35]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="md:col-span-5 space-y-4">
            <div className="font-editorial text-2xl font-semibold tracking-tight text-white">
              Global Smart Picks
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Discover Better. Choose Smarter. Practical guides, honest comparisons, and transparent buying frameworks across technology, smart shopping, lifestyle, and business.
            </p>
            <div className="text-xs text-slate-400 space-y-1 pt-1">
              <p>Editorial &amp; Partnerships: dgdigitalwebteam@gmail.com</p>
              <p>
                Live WordPress Publication:{' '}
                <a
                  href="https://globalsmartpicks2.wordpress.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#24B8D5] hover:underline"
                >
                  globalsmartpicks2.wordpress.com
                </a>
              </p>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wide text-slate-300 mb-4">
              Publication Categories
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.slug)}
                  className="text-left text-sm text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-slate-300 mb-4">
              Transparency &amp; Deployment
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectLegal('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Global Smart Picks
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectLegal('affiliate-disclosure')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Affiliate Disclosure
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectLegal('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectLegal('privacy-policy')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectLegal('terms-of-use')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Terms of Use
                </button>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigateSection('wp-kit')}
                  className="text-[#24B8D5] hover:text-white transition-colors font-medium cursor-pointer"
                >
                  WordPress.com Theme &amp; Block Kit
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Global Smart Picks. Informational &amp; educational publishing.</p>
          <p>
            Affiliate transparency: always verify current pricing and terms with providers before purchasing.
          </p>
        </div>
      </div>
    </footer>
  );
}
