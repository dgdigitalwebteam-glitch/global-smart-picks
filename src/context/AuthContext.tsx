import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';

export interface SavedBookmarkRecord {
  userId: string;
  guideSlug: string;
  title: string;
  categoryName: string;
  completedSteps: string[];
}

export interface EditorialNoteRecord {
  slug: string;
  title: string;
  categorySlug: string;
  summary: string;
  status: 'draft' | 'published';
  authorUid: string;
}

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  bookmarks: SavedBookmarkRecord[];
  publishedNotes: EditorialNoteRecord[];
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  isGuideSaved: (guideSlug: string) => boolean;
  getCompletedSteps: (guideSlug: string) => string[];
  toggleBookmark: (
    guideSlug: string,
    title: string,
    categoryName: string
  ) => Promise<void>;
  toggleChecklistStep: (
    guideSlug: string,
    title: string,
    categoryName: string,
    stepText: string
  ) => Promise<void>;
  subscribeNewsletter: (
    email: string,
    source: 'homepage-dispatch' | 'article-footer'
  ) => Promise<void>;
  saveEditorialNote: (note: Omit<EditorialNoteRecord, 'authorUid'>) => Promise<void>;
  deleteEditorialNote: (slug: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;

function sanitizeId(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [bookmarks, setBookmarks] = useState<SavedBookmarkRecord[]>([]);
  const [publishedNotes, setPublishedNotes] = useState<EditorialNoteRecord[]>([]);

  const isAdmin = Boolean(
    user && user.emailVerified && user.email === 'dgdigitalwebteam@gmail.com'
  );

  // Auth listener + user profile sync
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);

      if (nextUser && nextUser.emailVerified && nextUser.email) {
        const userPath = `users/${nextUser.uid}`;
        const userRef = doc(db, 'users', nextUser.uid);
        try {
          const snap = await getDoc(userRef);
          const safeDisplayName = (nextUser.displayName || nextUser.email.split('@')[0] || 'Reader')
            .trim()
            .slice(0, 120);
          const safeEmail = nextUser.email.trim().slice(0, 254);

          if (!snap.exists()) {
            await setDoc(userRef, {
              uid: nextUser.uid,
              displayName: safeDisplayName,
              email: safeEmail,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          } else {
            await updateDoc(userRef, {
              displayName: safeDisplayName,
              email: safeEmail,
              updatedAt: serverTimestamp(),
            });
          }
        } catch (error) {
          console.error('Failed to sync reader profile:', userPath, error);
        }
      } else {
        setBookmarks([]);
      }
    });

    return () => unsub();
  }, []);

  // Bookmarks real-time subscription (only when authenticated)
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      setBookmarks([]);
      return;
    }

    const bookmarksPath = `users/${user.uid}/bookmarks`;
    const q = query(
      collection(db, bookmarksPath),
      where('userId', '==', user.uid)
    );

    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const list: SavedBookmarkRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            userId: String(data.userId || user.uid),
            guideSlug: String(data.guideSlug || d.id),
            title: String(data.title || ''),
            categoryName: String(data.categoryName || ''),
            completedSteps: Array.isArray(data.completedSteps)
              ? data.completedSteps.map(String).slice(0, 20)
              : [],
          };
        });
        setBookmarks(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, bookmarksPath);
      }
    );

    return () => unsub();
  }, [authReady, user]);

  // Public published editorial notes subscription
  useEffect(() => {
    const notesPath = 'editorialNotes';
    const q = query(
      collection(db, notesPath),
      where('status', '==', 'published')
    );

    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const list: EditorialNoteRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            slug: String(data.slug || d.id),
            title: String(data.title || ''),
            categorySlug: String(data.categorySlug || 'technology'),
            summary: String(data.summary || ''),
            status: data.status === 'draft' ? 'draft' : 'published',
            authorUid: String(data.authorUid || ''),
          };
        });
        setPublishedNotes(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, notesPath);
      }
    );

    return () => unsub();
  }, []);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const isGuideSaved = useCallback(
    (guideSlug: string) => bookmarks.some((b) => b.guideSlug === guideSlug),
    [bookmarks]
  );

  const getCompletedSteps = useCallback(
    (guideSlug: string) =>
      bookmarks.find((b) => b.guideSlug === guideSlug)?.completedSteps ?? [],
    [bookmarks]
  );

  const toggleBookmark = useCallback(
    async (guideSlug: string, title: string, categoryName: string) => {
      if (!user || !user.emailVerified) {
        await signInWithPopup(auth, googleProvider);
        return;
      }

      const safeSlug = sanitizeId(guideSlug);
      if (!ID_PATTERN.test(safeSlug)) return;

      const docPath = `users/${user.uid}/bookmarks/${safeSlug}`;
      const docRef = doc(db, 'users', user.uid, 'bookmarks', safeSlug);
      const existing = bookmarks.find((b) => b.guideSlug === safeSlug);

      try {
        if (existing) {
          await deleteDoc(docRef);
        } else {
          await setDoc(docRef, {
            userId: user.uid,
            guideSlug: safeSlug,
            title: title.trim().slice(0, 200),
            categoryName: categoryName.trim().slice(0, 80),
            completedSteps: [],
            savedAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(
          error,
          existing ? OperationType.DELETE : OperationType.CREATE,
          docPath
        );
      }
    },
    [bookmarks, user]
  );

  const toggleChecklistStep = useCallback(
    async (
      guideSlug: string,
      title: string,
      categoryName: string,
      stepText: string
    ) => {
      if (!user || !user.emailVerified) {
        await signInWithPopup(auth, googleProvider);
        return;
      }

      const safeSlug = sanitizeId(guideSlug);
      if (!ID_PATTERN.test(safeSlug)) return;

      const cleanStep = stepText.trim().slice(0, 200);
      const docPath = `users/${user.uid}/bookmarks/${safeSlug}`;
      const docRef = doc(db, 'users', user.uid, 'bookmarks', safeSlug);
      const existing = bookmarks.find((b) => b.guideSlug === safeSlug);

      try {
        if (!existing) {
          await setDoc(docRef, {
            userId: user.uid,
            guideSlug: safeSlug,
            title: title.trim().slice(0, 200),
            categoryName: categoryName.trim().slice(0, 80),
            completedSteps: [cleanStep],
            savedAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          const nextSteps = existing.completedSteps.includes(cleanStep)
            ? existing.completedSteps.filter((s) => s !== cleanStep)
            : [...existing.completedSteps, cleanStep].slice(0, 20);

          await updateDoc(docRef, {
            title: title.trim().slice(0, 200),
            categoryName: categoryName.trim().slice(0, 80),
            completedSteps: nextSteps,
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(
          error,
          existing ? OperationType.UPDATE : OperationType.CREATE,
          docPath
        );
      }
    },
    [bookmarks, user]
  );

  const subscribeNewsletter = useCallback(
    async (email: string, source: 'homepage-dispatch' | 'article-footer') => {
      const cleanedEmail = email.trim().toLowerCase().slice(0, 254);
      if (!EMAIL_PATTERN.test(cleanedEmail) || cleanedEmail.length < 5) {
        throw new Error('Please enter a valid email address.');
      }

      const subscriberId = `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const docPath = `newsletterSubscribers/${subscriberId}`;
      try {
        await setDoc(doc(db, 'newsletterSubscribers', subscriberId), {
          email: cleanedEmail,
          source,
          createdAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, docPath);
      }
    },
    []
  );

  const saveEditorialNote = useCallback(
    async (note: Omit<EditorialNoteRecord, 'authorUid'>) => {
      if (!user || !isAdmin) {
        throw new Error('Admin sign-in is required to publish editorial notes.');
      }

      const safeSlug = sanitizeId(note.slug);
      if (!ID_PATTERN.test(safeSlug)) {
        throw new Error('Slug must use letters, numbers, or hyphens.');
      }

      const docPath = `editorialNotes/${safeSlug}`;
      const docRef = doc(db, 'editorialNotes', safeSlug);

      try {
        const existingSnap = await getDoc(docRef);
        if (!existingSnap.exists()) {
          await setDoc(docRef, {
            slug: safeSlug,
            title: note.title.trim().slice(0, 200),
            categorySlug: sanitizeId(note.categorySlug).slice(0, 80),
            summary: note.summary.trim().slice(0, 600),
            status: note.status,
            authorUid: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          await updateDoc(docRef, {
            title: note.title.trim().slice(0, 200),
            categorySlug: sanitizeId(note.categorySlug).slice(0, 80),
            summary: note.summary.trim().slice(0, 600),
            status: note.status,
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, docPath);
      }
    },
    [isAdmin, user]
  );

  const deleteEditorialNote = useCallback(
    async (slug: string) => {
      if (!user || !isAdmin) return;
      const safeSlug = sanitizeId(slug);
      const docPath = `editorialNotes/${safeSlug}`;
      try {
        await deleteDoc(doc(db, 'editorialNotes', safeSlug));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, docPath);
      }
    },
    [isAdmin, user]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      authReady,
      isAdmin,
      bookmarks,
      publishedNotes,
      signInWithGoogle,
      signOutUser,
      isGuideSaved,
      getCompletedSteps,
      toggleBookmark,
      toggleChecklistStep,
      subscribeNewsletter,
      saveEditorialNote,
      deleteEditorialNote,
    }),
    [
      authReady,
      bookmarks,
      deleteEditorialNote,
      getCompletedSteps,
      isAdmin,
      isGuideSaved,
      publishedNotes,
      saveEditorialNote,
      signInWithGoogle,
      signOutUser,
      subscribeNewsletter,
      toggleBookmark,
      toggleChecklistStep,
      user,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }
  return ctx;
}
