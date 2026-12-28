import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, ReactNode } from 'react';
import { type DocEntry } from '../data/docsManifest';
import {
  type PageRoute,
  type AppLang,
  type DocResolution,
  parseCurrentUrl,
  buildRoutePath,
  resolveDocument,
  VALID_LANGS,
} from '../lib/router';
import { computePageMetadata, updateDocumentHead, getDeploymentBasePath } from '../lib/seo';
import { isRtlPrefix } from '../i18n/config';

function safeStorageGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota/security errors in restricted browsing contexts
  }
}

interface AppContextType {
  lang: AppLang;
  setLang: (lang: AppLang) => void;
  toggleLang: () => void;
  isRtl: boolean;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  route: PageRoute;
  setRoute: (route: PageRoute) => void;
  activeDocSlug: string;
  setActiveDocSlug: (slug: string) => void;
  activeDoc: DocEntry | null;
  docResolution: DocResolution | null;
  navigateToDoc: (slug: string, targetLang?: AppLang, options?: { query?: string; hash?: string }) => void;
  navigate: (route: PageRoute, docSlug?: string, targetLang?: AppLang, options?: { query?: string; hash?: string }) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  openSearch: () => void;
  closeSearch: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => parseCurrentUrl(), []);

  const [lang, setLangState] = useState<AppLang>(initial.lang);
  const [route, setRouteState] = useState<PageRoute>(initial.route);
  const [activeDocSlug, setActiveDocSlugState] = useState<string>(initial.docSlug || 'index');

  const [theme, setThemeState] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = safeStorageGet('parsikit_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark';
    }
    return 'light';
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const isRtl = useMemo(() => isRtlPrefix(lang), [lang]);

  const docResolution = useMemo<DocResolution | null>(() => {
    if (route !== 'docs') return null;
    return resolveDocument(lang, activeDocSlug);
  }, [lang, activeDocSlug, route]);

  const activeDoc = useMemo<DocEntry | null>(() => {
    if (route !== 'docs') return null;
    return docResolution?.doc || null;
  }, [route, docResolution]);

  useEffect(() => {
    const meta = computePageMetadata(lang, route, activeDoc);
    updateDocumentHead(meta, lang);
    safeStorageSet('parsikit_lang', lang);
  }, [lang, route, activeDoc]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', theme === 'dark');
      document.documentElement.setAttribute('data-theme', theme);
      safeStorageSet('parsikit_theme', theme);

      const themeColor = theme === 'dark' ? '#0B1412' : '#F6F3EC';
      const metaTags = document.querySelectorAll('meta[name="theme-color"]');
      if (metaTags.length > 0) {
        metaTags.forEach((tag) => {
          tag.removeAttribute('media');
          tag.setAttribute('content', themeColor);
        });
      } else {
        const meta = document.createElement('meta');
        meta.setAttribute('name', 'theme-color');
        meta.setAttribute('content', themeColor);
        document.head.appendChild(meta);
      }
    }
  }, [theme]);

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseCurrentUrl();
      setLangState(parsed.lang);
      setRouteState(parsed.route);
      setActiveDocSlugState(parsed.docSlug || 'index');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (
      newRoute: PageRoute,
      docSlug?: string,
      targetLang?: AppLang,
      options?: { query?: string; hash?: string }
    ) => {
      const effectiveLang = targetLang || lang;
      const effectiveSlug = docSlug || (newRoute === 'docs' ? activeDocSlug : undefined);

      let finalRoute = newRoute;
      if (newRoute === 'docs' && effectiveSlug) {
        const res = resolveDocument(effectiveLang, effectiveSlug);
        if (res.status === 'not-found') {
          finalRoute = 'not-found';
        }
      }

      const newPath = buildRoutePath(effectiveLang, finalRoute, effectiveSlug, options);
      const fullBrowserPath = `${getDeploymentBasePath()}${newPath}`;

      if (
        typeof window !== 'undefined' &&
        window.location.pathname + window.location.search + window.location.hash !== fullBrowserPath
      ) {
        window.history.pushState(null, '', fullBrowserPath);
      }

      if (targetLang && targetLang !== lang) {
        setLangState(targetLang);
      }
      setRouteState(finalRoute);
      if (effectiveSlug) {
        setActiveDocSlugState(effectiveSlug);
      }

      if (typeof window !== 'undefined') {
        if (options?.hash) {
          const targetId = options.hash;
          window.requestAnimationFrame(() => {
            const el = document.getElementById(targetId);
            if (el) {
              const topOffset = el.getBoundingClientRect().top + window.scrollY - 92;
              window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
            } else {
              window.setTimeout(() => {
                const retryEl = document.getElementById(targetId);
                if (retryEl) {
                  const topOffset = retryEl.getBoundingClientRect().top + window.scrollY - 92;
                  window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
                }
              }, 80);
            }
          });
        } else if (!targetLang || targetLang === lang) {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }
    },
    [lang, activeDocSlug]
  );

  const setRoute = useCallback(
    (newRoute: PageRoute) => {
      navigate(newRoute, newRoute === 'docs' ? activeDocSlug : undefined, lang);
    },
    [navigate, activeDocSlug, lang]
  );

  const setActiveDocSlug = useCallback(
    (slug: string) => {
      navigate('docs', slug, lang);
    },
    [navigate, lang]
  );

  const navigateToDoc = useCallback(
    (slug: string, targetLang?: AppLang, options?: { query?: string; hash?: string }) => {
      navigate('docs', slug, targetLang || lang, options);
    },
    [navigate, lang]
  );

  const setLang = useCallback(
    (newLang: AppLang) => {
      if (newLang === lang) return;
      let targetDocSlug = activeDocSlug;
      if (route === 'docs' && activeDoc?.counterparts?.[newLang]) {
        targetDocSlug = activeDoc.counterparts[newLang]!;
      }
      const query = typeof window !== 'undefined' ? window.location.search.replace(/^\?/, '') : undefined;
      const hash = typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : undefined;
      navigate(route, targetDocSlug, newLang, {
        query: query || undefined,
        hash: hash || undefined,
      });
    },
    [lang, route, activeDocSlug, activeDoc, navigate]
  );

  const toggleLang = useCallback(() => {
    const nextIdx = (VALID_LANGS.indexOf(lang) + 1) % VALID_LANGS.length;
    setLang(VALID_LANGS[nextIdx]);
  }, [lang, setLang]);

  const setTheme = useCallback((newTheme: 'light' | 'dark') => {
    setThemeState(newTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
        return;
      }
      const target = e.target as HTMLElement | null;
      const isTypingTarget =
        !target ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) ||
        target.isContentEditable;
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !isTypingTarget) {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const value = useMemo<AppContextType>(
    () => ({
      lang,
      setLang,
      toggleLang,
      isRtl,
      theme,
      setTheme,
      toggleTheme,
      route,
      setRoute,
      activeDocSlug,
      setActiveDocSlug,
      activeDoc,
      docResolution,
      navigateToDoc,
      navigate,
      isSearchOpen,
      setIsSearchOpen,
      openSearch,
      closeSearch,
    }),
    [
      lang,
      setLang,
      toggleLang,
      isRtl,
      theme,
      setTheme,
      toggleTheme,
      route,
      setRoute,
      activeDocSlug,
      setActiveDocSlug,
      activeDoc,
      docResolution,
      navigateToDoc,
      navigate,
      isSearchOpen,
      openSearch,
      closeSearch,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within an AppProvider');
  return ctx;
}
