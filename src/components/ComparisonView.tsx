import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { ARTICLES, COMPARISON_FRAMEWORKS, LegalPage } from '../data/editorialData';

interface ComparisonViewProps {
  onBackHome: () => void;
  onSelectArticle: (slug: string) => void;
  onSelectLegal: (slug: LegalPage['slug']) => void;
}

export function ComparisonView({
  onBackHome,
  onSelectArticle,
  onSelectLegal,
}: ComparisonViewProps) {
  const [selectedId, setSelectedId] = useState(COMPARISON_FRAMEWORKS[0].id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const current =
    COMPARISON_FRAMEWORKS.find((c) => c.id === selectedId) ?? COMPARISON_FRAMEWORKS[0];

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

        <header className="max-w-3xl pb-8 border-b border-[#E8EAED]">
          <p className="text-xs font-semibold text-[#2864E9] mb-2">
            Smart Shopping &amp; Decision Frameworks
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101D35]">
            Product &amp; Plan Comparison Hub
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#17191D]/75 leading-relaxed">
            Compare option tiers systematically across task fit, billing cadence, privacy controls, and durability trade-offs—without fabricated ratings or hype.
          </p>
        </header>

        <div className="flex flex-wrap gap-2 py-6">
          {COMPARISON_FRAMEWORKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`px-4 py-2.5 min-h-[40px] rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                selectedId === item.id
                  ? 'bg-[#101D35] text-white'
                  : 'bg-[#FFFFFF] text-[#17191D]/75 border border-[#E8EAED] hover:border-[#2864E9]'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div className="bg-[#FFFFFF] border border-[#E8EAED] rounded-xl overflow-hidden mb-10">
          <div className="p-6 border-b border-[#E8EAED] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#101D35]">
                {current.title}
              </h2>
              <p className="text-sm text-[#17191D]/70 mt-1">{current.subtitle}</p>
            </div>
            <span className="text-xs font-mono text-[#17191D]/60 shrink-0">
              {current.lastUpdated}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#FAFAF8] border-b border-[#E8EAED] text-xs font-semibold text-[#101D35]">
                  <th className="py-4 px-5">Option Tier</th>
                  <th className="py-4 px-5">Best Suited For</th>
                  <th className="py-4 px-5">Cost &amp; Limits</th>
                  <th className="py-4 px-5">Privacy Control</th>
                  <th className="py-4 px-5">Key Trade-Off</th>
                  <th className="py-4 px-5">Verify Before Buying</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAED]">
                {current.rows.map((row) => (
                  <tr key={row.optionType} className="hover:bg-[#FAFAF8]/60">
                    <td className="py-4 px-5 font-semibold text-[#101D35] whitespace-nowrap">
                      {row.optionType}
                    </td>
                    <td className="py-4 px-5 text-[#17191D]/80">{row.bestSuitedFor}</td>
                    <td className="py-4 px-5 text-[#17191D]/75">{row.pricingModel}</td>
                    <td className="py-4 px-5 text-[#17191D]/75">{row.privacyControl}</td>
                    <td className="py-4 px-5 text-[#17191D]/75">{row.keyTradeoff}</td>
                    <td className="py-4 px-5 font-medium text-[#2864E9]">
                      {row.verifyBeforeBuying}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-6">
            <h3 className="font-editorial text-xl font-semibold text-[#101D35] mb-4">
              Pre-Purchase Verification Steps
            </h3>
            <ul className="space-y-3 text-sm text-[#17191D]/80">
              {current.buyingSteps.map((step) => (
                <li key={step} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2864E9] shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-editorial text-xl font-semibold text-[#101D35] mb-2">
                Related Editorial Guides
              </h3>
              <p className="text-sm text-[#17191D]/70 mb-4">
                Read full checklists before finalizing a subscription or hardware purchase.
              </p>
              <div className="space-y-2.5">
                {ARTICLES.slice(0, 3).map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => onSelectArticle(a.slug)}
                    className="w-full text-left p-3 rounded-md border border-[#E8EAED] hover:border-[#2864E9] flex items-center justify-between gap-3 transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-medium text-[#101D35]">{a.title}</span>
                    <ArrowRight className="w-4 h-4 text-[#2864E9] shrink-0" />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E8EAED] text-xs text-[#17191D]/65">
              Always check current terms on official websites.{' '}
              <button
                type="button"
                onClick={() => onSelectLegal('affiliate-disclosure')}
                className="text-[#2864E9] hover:underline font-medium cursor-pointer"
              >
                Read Affiliate Disclosure
              </button>
              .
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
