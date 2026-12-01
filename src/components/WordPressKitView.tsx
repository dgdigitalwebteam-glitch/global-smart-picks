import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Copy, Download, FileCode, Layers, ShieldCheck } from 'lucide-react';
import {
  ADMIN_WORKFLOW_STEPS,
  SEO_RECOMMENDATIONS,
  WP_ADDITIONAL_CSS,
  WP_BLOCK_PATTERNS,
  WP_PLAN_MATRIX,
  WP_THEME_FILES,
} from '../data/wordpressKitData';

interface WordPressKitViewProps {
  onBackHome: () => void;
}

export function WordPressKitView({ onBackHome }: WordPressKitViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeFilePath, setActiveFilePath] = useState<string>(WP_THEME_FILES[0].path);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleCopy = async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const activeThemeFile =
    WP_THEME_FILES.find((f) => f.path === activeFilePath) ?? WP_THEME_FILES[0];

  const brandPalette = [
    { name: 'Ivory Canvas', hex: '#FAFAF8', role: 'Primary page background' },
    { name: 'Pure White', hex: '#FFFFFF', role: 'Editorial card surfaces' },
    { name: 'Charcoal Ink', hex: '#17191D', role: 'Body copy & reading text' },
    { name: 'Silver Hairline', hex: '#E8EAED', role: '1px dividers & card borders' },
    { name: 'Editorial Navy', hex: '#101D35', role: 'Headings & footer canvas' },
    { name: 'Electric Blue', hex: '#2864E9', role: 'Primary buttons & links' },
    { name: 'Cyan Accent', hex: '#24B8D5', role: 'Highlights on dark navy' },
  ];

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

        {/* Hero / Download Header */}
        <header className="bg-[#FFFFFF] border border-[#E8EAED] rounded-xl p-6 sm:p-10 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-[#2864E9] mb-2">
                WordPress.com Implementation &amp; Theme Package
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D35]">
                Deploy Global Smart Picks on WordPress.com
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#17191D]/75 leading-relaxed max-w-2xl">
                Built specifically for globalsmartpicks2.wordpress.com. Choose either the copy-paste Block Editor kit (works on Free, Personal, and Premium plans without plugins) or the installable Full Site Editing (FSE) Block Theme .zip (for Business/Creator plans or self-hosted WordPress).
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href="/global-smart-picks-theme.zip"
                download="global-smart-picks-theme.zip"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#2864E9] hover:bg-[#101D35] text-white text-sm font-semibold transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Block Theme (.ZIP)
              </a>
              <span className="text-xs text-[#17191D]/60 text-center lg:text-left">
                Includes style.css, theme.json, header/footer parts &amp; templates
              </span>
            </div>
          </div>
        </header>

        {/* Plan Compatibility Table */}
        <section className="mb-12">
          <h2 className="font-editorial text-2xl font-semibold text-[#101D35] mb-4">
            1. WordPress.com Plan Compatibility Guide
          </h2>
          <div className="bg-[#FFFFFF] border border-[#E8EAED] rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-[#FAFAF8] border-b border-[#E8EAED] text-xs font-semibold text-[#101D35]">
                    <th className="py-3.5 px-5">WordPress.com Plan</th>
                    <th className="py-3.5 px-5">Custom .ZIP Upload</th>
                    <th className="py-3.5 px-5">Custom Plugins</th>
                    <th className="py-3.5 px-5">Recommended Deployment Path</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EAED]">
                  {WP_PLAN_MATRIX.map((row) => (
                    <tr key={row.plan}>
                      <td className="py-4 px-5 font-semibold text-[#101D35]">{row.plan}</td>
                      <td className="py-4 px-5 text-[#17191D]/75">{row.customThemeUpload}</td>
                      <td className="py-4 px-5 text-[#17191D]/75">{row.customPlugins}</td>
                      <td className="py-4 px-5 text-[#2864E9] font-medium">
                        {row.recommendedMethod}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Brand Palette Reference */}
        <section className="mb-12">
          <h2 className="font-editorial text-2xl font-semibold text-[#101D35] mb-2">
            2. Global Styles Color Tokens (Site Editor → Styles)
          </h2>
          <p className="text-sm text-[#17191D]/70 mb-5">
            Works on every WordPress.com plan using the default Twenty Twenty-Four or Twenty Twenty-Five theme.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {brandPalette.map((color) => (
              <button
                key={color.hex}
                type="button"
                onClick={() => handleCopy(color.hex, color.hex)}
                className="text-left bg-[#FFFFFF] border border-[#E8EAED] hover:border-[#2864E9] rounded-lg p-3 transition-colors cursor-pointer"
              >
                <div
                  className="h-10 rounded-md border border-[#E8EAED] mb-2.5"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="text-xs font-semibold text-[#101D35]">{color.name}</div>
                <div className="text-xs font-mono text-[#2864E9] mt-0.5">
                  {copiedId === color.hex ? 'Copied' : color.hex}
                </div>
                <div className="text-[11px] text-[#17191D]/60 mt-1 leading-tight">
                  {color.role}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Copy-Paste Block Editor Patterns */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <Layers className="w-5 h-5 text-[#2864E9]" />
            <h2 className="font-editorial text-2xl font-semibold text-[#101D35]">
              3. Block Editor Patterns (All WordPress.com Plans)
            </h2>
          </div>
          <p className="text-sm text-[#17191D]/70 mb-6 max-w-3xl">
            In the WordPress Block Editor, click the three-dot menu → Code Editor (or paste directly into a new paragraph block) to insert these pre-styled Global Smart Picks blocks with zero custom plugins.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {WP_BLOCK_PATTERNS.map((pattern) => (
              <div
                key={pattern.id}
                className="bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h3 className="font-editorial text-lg font-semibold text-[#101D35]">
                        {pattern.title}
                      </h3>
                      <p className="text-xs text-[#17191D]/60 mt-0.5">
                        Plans: {pattern.compatiblePlans}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(pattern.id, pattern.markup)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[#FAFAF8] border border-[#E8EAED] hover:border-[#2864E9] text-[#101D35] shrink-0 cursor-pointer"
                    >
                      {copiedId === pattern.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#2864E9]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Block
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-[#17191D]/75 mb-3">{pattern.useCase}</p>
                  <pre className="p-3 rounded-md bg-[#101D35] text-slate-200 text-[11px] font-mono overflow-x-auto max-h-44 leading-relaxed">
                    <code>{pattern.markup}</code>
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Additional CSS + Theme Source Files */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-5">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-editorial text-xl font-semibold text-[#101D35]">
                4. Additional CSS (Premium+)
              </h2>
              <button
                type="button"
                onClick={() => handleCopy('wp-css', WP_ADDITIONAL_CSS)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[#FAFAF8] border border-[#E8EAED] hover:border-[#2864E9] text-[#101D35] cursor-pointer"
              >
                {copiedId === 'wp-css' ? 'Copied' : 'Copy CSS'}
              </button>
            </div>
            <p className="text-xs text-[#17191D]/65 mb-3">
              Paste into Appearance → Editor → Styles → Additional CSS.
            </p>
            <pre className="p-3.5 rounded-md bg-[#101D35] text-slate-200 text-[11px] font-mono overflow-x-auto max-h-80 leading-relaxed">
              <code>{WP_ADDITIONAL_CSS}</code>
            </pre>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-5">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-[#2864E9]" />
                <h2 className="font-editorial text-xl font-semibold text-[#101D35]">
                  5. Block Theme Source Inspector
                </h2>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(activeThemeFile.path, activeThemeFile.content)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[#FAFAF8] border border-[#E8EAED] hover:border-[#2864E9] text-[#101D35] cursor-pointer"
              >
                {copiedId === activeThemeFile.path ? 'Copied' : 'Copy File'}
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {WP_THEME_FILES.map((file) => (
                <button
                  key={file.path}
                  type="button"
                  onClick={() => setActiveFilePath(file.path)}
                  className={`px-3 py-1.5 rounded-md text-xs font-mono cursor-pointer transition-colors ${
                    activeFilePath === file.path
                      ? 'bg-[#101D35] text-white'
                      : 'bg-[#FAFAF8] text-[#17191D]/75 border border-[#E8EAED]'
                  }`}
                >
                  {file.path}
                </button>
              ))}
            </div>

            <p className="text-xs text-[#17191D]/70 mb-3">{activeThemeFile.purpose}</p>
            <pre className="p-3.5 rounded-md bg-[#101D35] text-slate-200 text-[11px] font-mono overflow-x-auto max-h-64 leading-relaxed">
              <code>{activeThemeFile.content}</code>
            </pre>
          </div>
        </section>

        {/* SEO & Editorial Admin Guide */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="w-5 h-5 text-[#2864E9]" />
              <h2 className="font-editorial text-2xl font-semibold text-[#101D35]">
                SEO &amp; URL Continuity Strategy
              </h2>
            </div>
            <div className="space-y-4">
              {SEO_RECOMMENDATIONS.map((item) => (
                <div key={item.title} className="pb-4 border-b border-[#E8EAED] last:border-b-0 last:pb-0">
                  <h3 className="text-sm font-semibold text-[#101D35]">{item.title}</h3>
                  <p className="mt-1 text-sm text-[#17191D]/75 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-6">
            <h2 className="font-editorial text-2xl font-semibold text-[#101D35] mb-4">
              WordPress Editorial Management Guide
            </h2>
            <div className="space-y-4">
              {ADMIN_WORKFLOW_STEPS.map((item) => (
                <div key={item.step} className="pb-4 border-b border-[#E8EAED] last:border-b-0 last:pb-0">
                  <h3 className="text-sm font-semibold text-[#101D35]">{item.step}</h3>
                  <p className="mt-1 text-sm text-[#17191D]/75 leading-relaxed">
                    {item.instruction}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
