import { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Check, LogIn, LogOut, Trash2 } from 'lucide-react';
import { ARTICLES, CATEGORIES } from '../data/editorialData';
import { useAuth } from '../context/AuthContext';

interface ReadingListViewProps {
  onBackHome: () => void;
  onSelectArticle: (slug: string) => void;
}

export function ReadingListView({ onBackHome, onSelectArticle }: ReadingListViewProps) {
  const {
    user,
    authReady,
    isAdmin,
    bookmarks,
    publishedNotes,
    signInWithGoogle,
    signOutUser,
    toggleBookmark,
    saveEditorialNote,
    deleteEditorialNote,
  } = useAuth();

  const [authError, setAuthError] = useState<string | null>(null);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteSlug, setNoteSlug] = useState('');
  const [noteCategory, setNoteCategory] = useState(CATEGORIES[0].slug);
  const [noteSummary, setNoteSummary] = useState('');
  const [noteStatusMsg, setNoteStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to complete Google sign-in.'
      );
    }
  };

  const handleCreateNote = async (e: FormEvent) => {
    e.preventDefault();
    setNoteStatusMsg(null);
    if (!noteTitle.trim() || !noteSummary.trim()) {
      setNoteStatusMsg('Please provide both a title and summary.');
      return;
    }
    const derivedSlug =
      noteSlug.trim() ||
      noteTitle
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

    try {
      await saveEditorialNote({
        slug: derivedSlug,
        title: noteTitle.trim(),
        categorySlug: noteCategory,
        summary: noteSummary.trim(),
        status: 'published',
      });
      setNoteTitle('');
      setNoteSlug('');
      setNoteSummary('');
      setNoteStatusMsg('Editorial note published.');
    } catch (err) {
      setNoteStatusMsg(err instanceof Error ? err.message : 'Unable to publish note.');
    }
  };

  return (
    <div className="bg-[#FAFAF8] pb-16">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#17191D]/75 hover:text-[#2864E9] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Edition
        </button>

        <header className="bg-[#FFFFFF] border border-[#E8EAED] rounded-xl p-6 sm:p-9 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[#2864E9] mb-2">
              Reader Workspace
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101D35]">
              Saved Guides &amp; Decision Checklists
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#17191D]/75 max-w-xl leading-relaxed">
              Sign in with Google to save buying guides and keep your pre-purchase checklist progress synchronized across sessions.
            </p>
          </div>

          <div className="shrink-0">
            {!authReady ? (
              <span className="text-xs text-[#17191D]/60">Loading account...</span>
            ) : user ? (
              <div className="flex flex-col sm:items-end gap-2">
                <div className="text-sm font-medium text-[#101D35]">
                  {user.displayName || user.email}
                </div>
                <div className="text-xs text-[#17191D]/60">{user.email}</div>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-medium bg-[#FAFAF8] border border-[#E8EAED] hover:border-[#101D35] rounded-md text-[#101D35] transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSignIn}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#2864E9] hover:bg-[#101D35] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Sign in with Google
              </button>
            )}
            {authError && (
              <p className="mt-2 text-xs text-red-700" role="alert">
                {authError}
              </p>
            )}
          </div>
        </header>

        {/* Bookmarks Section */}
        <section className="mb-12">
          <div className="flex items-baseline justify-between border-b border-[#E8EAED] pb-3 mb-6">
            <h2 className="font-editorial text-2xl font-semibold text-[#101D35]">
              Your Saved Reading List
            </h2>
            {user && (
              <span className="text-xs font-mono tabular-nums text-[#17191D]/60">
                {bookmarks.length} saved
              </span>
            )}
          </div>

          {!user ? (
            <div className="bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-8 text-center">
              <Bookmark className="w-6 h-6 text-[#2864E9] mx-auto mb-3" strokeWidth={1.5} />
              <h3 className="font-editorial text-xl font-semibold text-[#101D35]">
                Sign in to access your reading list
              </h3>
              <p className="mt-2 text-sm text-[#17191D]/70 max-w-md mx-auto">
                Your saved buying guides and checked checklist items are stored privately under your verified account.
              </p>
            </div>
          ) : bookmarks.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-8">
              <h3 className="font-editorial text-xl font-semibold text-[#101D35]">
                No guides saved yet
              </h3>
              <p className="mt-2 text-sm text-[#17191D]/70 mb-5">
                Open any guide and select “Save Guide” or check off items in its Quick Decision Checklist.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ARTICLES.slice(0, 2).map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => onSelectArticle(article.slug)}
                    className="text-left p-4 rounded-md border border-[#E8EAED] hover:border-[#2864E9] bg-[#FAFAF8] transition-colors cursor-pointer"
                  >
                    <div className="text-xs text-[#17191D]/55 mb-1">
                      {article.categoryName} · {article.readingTime}
                    </div>
                    <div className="font-editorial text-base font-semibold text-[#101D35]">
                      {article.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {bookmarks.map((bm) => {
                const matchedArticle = ARTICLES.find((a) => a.slug === bm.guideSlug);
                const totalSteps = matchedArticle?.checklist.length ?? 0;
                return (
                  <div
                    key={bm.guideSlug}
                    className="bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#17191D]/60 mb-2">
                        <span>{bm.categoryName}</span>
                        {totalSteps > 0 && (
                          <span className="font-mono tabular-nums text-[#2864E9]">
                            {bm.completedSteps.length} / {totalSteps} verified
                          </span>
                        )}
                      </div>
                      <h3 className="font-editorial text-lg font-semibold text-[#101D35] leading-snug">
                        {bm.title}
                      </h3>
                      {bm.completedSteps.length > 0 && (
                        <ul className="mt-3 space-y-1 text-xs text-[#17191D]/75">
                          {bm.completedSteps.slice(0, 3).map((step) => (
                            <li key={step} className="flex items-start gap-1.5">
                              <Check className="w-3.5 h-3.5 text-[#2864E9] shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{step}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-[#E8EAED] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(bm.guideSlug)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2864E9] hover:underline cursor-pointer"
                      >
                        Open guide
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          void toggleBookmark(bm.guideSlug, bm.title, bm.categoryName)
                        }
                        aria-label={`Remove ${bm.title} from reading list`}
                        className="inline-flex items-center gap-1 text-xs text-[#17191D]/60 hover:text-red-700 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Published Editorial Briefings + Admin Publisher */}
        {(publishedNotes.length > 0 || isAdmin) && (
          <section className="pt-8 border-t border-[#E8EAED]">
            <h2 className="font-editorial text-2xl font-semibold text-[#101D35] mb-5">
              Editorial Briefings &amp; Updates
            </h2>

            {publishedNotes.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                {publishedNotes.map((note) => (
                  <div
                    key={note.slug}
                    className="bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-xs text-[#2864E9] font-medium mb-1">
                        {CATEGORIES.find((c) => c.slug === note.categorySlug)?.name ||
                          note.categorySlug}
                      </div>
                      <h3 className="font-editorial text-lg font-semibold text-[#101D35]">
                        {note.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#17191D]/75 leading-relaxed">
                        {note.summary}
                      </p>
                    </div>
                    {isAdmin && (
                      <div className="mt-4 pt-3 border-t border-[#E8EAED] flex justify-end">
                        <button
                          type="button"
                          onClick={() => void deleteEditorialNote(note.slug)}
                          className="text-xs text-red-700 hover:underline cursor-pointer"
                        >
                          Delete briefing
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {isAdmin && (
              <form
                onSubmit={handleCreateNote}
                className="bg-[#FFFFFF] border border-[#E8EAED] rounded-lg p-6 space-y-4"
              >
                <h3 className="font-editorial text-lg font-semibold text-[#101D35]">
                  Publish Editorial Briefing
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="note-title"
                      className="block text-xs font-medium text-[#17191D]/75 mb-1"
                    >
                      Headline
                    </label>
                    <input
                      id="note-title"
                      type="text"
                      value={noteTitle}
                      onChange={(e) => setNoteTitle(e.target.value)}
                      maxLength={200}
                      placeholder="Q4 Software Pricing Verification Update"
                      className="w-full px-3 py-2 text-sm border border-[#E8EAED] rounded-md bg-[#FAFAF8] focus:outline-none focus:border-[#2864E9]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="note-category"
                      className="block text-xs font-medium text-[#17191D]/75 mb-1"
                    >
                      Category
                    </label>
                    <select
                      id="note-category"
                      value={noteCategory}
                      onChange={(e) => setNoteCategory(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-[#E8EAED] rounded-md bg-[#FAFAF8] focus:outline-none focus:border-[#2864E9]"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="note-slug"
                    className="block text-xs font-medium text-[#17191D]/75 mb-1"
                  >
                    URL Slug (optional)
                  </label>
                  <input
                    id="note-slug"
                    type="text"
                    value={noteSlug}
                    onChange={(e) => setNoteSlug(e.target.value)}
                    maxLength={128}
                    placeholder="q4-software-pricing-update"
                    className="w-full px-3 py-2 text-sm font-mono border border-[#E8EAED] rounded-md bg-[#FAFAF8] focus:outline-none focus:border-[#2864E9]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="note-summary"
                    className="block text-xs font-medium text-[#17191D]/75 mb-1"
                  >
                    Summary
                  </label>
                  <textarea
                    id="note-summary"
                    rows={3}
                    value={noteSummary}
                    onChange={(e) => setNoteSummary(e.target.value)}
                    maxLength={600}
                    placeholder="Concise factual summary for readers..."
                    className="w-full px-3 py-2 text-sm border border-[#E8EAED] rounded-md bg-[#FAFAF8] focus:outline-none focus:border-[#2864E9]"
                  />
                </div>
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-5 py-2.5 min-h-[40px] rounded-md bg-[#2864E9] hover:bg-[#101D35] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Publish Note
                  </button>
                  {noteStatusMsg && (
                    <span className="text-xs text-[#2864E9]">{noteStatusMsg}</span>
                  )}
                </div>
              </form>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
