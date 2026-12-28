import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion } from 'motion/react';
import {
  BookOpen,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Menu,
  X,
  Code2,
  Compass,
  FileText,
  Layers,
  Share2,
  Check,
  AlertCircle,
  AlertTriangle,
  Search,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_DOCS } from '../data/docsManifest';
import { getTranslations } from '../i18n/translations';
import { renderMarkdownToHtml } from '../lib/markdown';
import { LOCALES, SUPPORTED_LANG_PREFIXES } from '../i18n/config';
import { getDeploymentBasePath } from '../lib/seo';
import { copyTextToClipboard, useCopyFeedback } from '../lib/clipboard';
import { getSearchableDocsForLang } from '../lib/search';

export function DocumentationView() {
  const {
    lang,
    setLang,
    setActiveDocSlug,
    navigateToDoc,
    isRtl,
    activeDoc,
    docResolution,
  } = useApp();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [activeHeadingId, setActiveHeadingId] = useState<string>('');
  const { status: shareStatus, copy: copyShareLink } = useCopyFeedback(2000);
  const copyTimersRef = useRef<Set<number>>(new Set());
  const copyButtonStateRef = useRef<WeakMap<HTMLButtonElement, { token: number; timerId?: number }>>(new WeakMap());
  const [sidebarFilter, setSidebarFilter] = useState('');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    'getting-started': true,
    tutorials: true,
    guides: true,
    api: true,
    development: false,
  });

  const t = getTranslations(lang);

  useEffect(() => {
    const timers = copyTimersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, []);

  // Close mobile sidebar on Escape
  useEffect(() => {
    if (!mobileSidebarOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileSidebarOpen(false);
      }
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [mobileSidebarOpen]);

  // Current doc: use activeDoc from context or resolved doc
  const currentDoc = activeDoc || docResolution?.doc || ALL_DOCS[0];

  const isFallback = Boolean(
    docResolution &&
      docResolution.status === 'fallback' &&
      docResolution.resolvedLang &&
      docResolution.resolvedLang !== lang
  );

  const contentLang =
    isFallback && docResolution?.resolvedLang ? docResolution.resolvedLang : lang;
  const contentLoc = LOCALES[contentLang] || LOCALES.en;

  // Reset sidebar filter when switching language
  useEffect(() => {
    setSidebarFilter('');
  }, [lang]);

  // Always expand the category group containing the active document
  useEffect(() => {
    setExpandedGroups((prev) =>
      prev[currentDoc.category] ? prev : { ...prev, [currentDoc.category]: true }
    );
  }, [currentDoc.category]);

  // Track reading progress & active heading on scroll
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setReadingProgress(progress);
      } else {
        setReadingProgress(0);
      }

      const headingElements = document.querySelectorAll(
        '.markdown-body h1[id], .markdown-body h2[id], .markdown-body h3[id]'
      );
      let currentId = '';
      for (const el of headingElements) {
        const top = el.getBoundingClientRect().top;
        if (top <= 128) {
          currentId = el.id;
        }
      }
      setActiveHeadingId(currentId);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentDoc.slug, lang]);

  const getCategoryTitle = (catId: string) => {
    switch (catId) {
      case 'getting-started':
        return lang === 'fa'
          ? 'شروع کار و مبانی'
          : lang === 'prs-af'
          ? 'آغاز کار و رهنمودها'
          : lang === 'tg'
          ? 'Оғози кор ва роҳнамоҳо'
          : 'Getting Started';
      case 'tutorials':
        return lang === 'fa'
          ? 'آموزش‌های گام‌به‌گام'
          : lang === 'prs-af'
          ? 'آموزش‌های عملی'
          : lang === 'tg'
          ? 'Омӯзишҳои амалӣ'
          : 'Tutorials';
      case 'guides':
        return lang === 'fa'
          ? 'راهنماهای کاربردی'
          : lang === 'prs-af'
          ? 'رهنمودهای تخنیکی'
          : lang === 'tg'
          ? 'Роҳнамоҳои фаннӣ'
          : 'Guides';
      case 'api':
        return lang === 'fa'
          ? 'مرجع کامل API'
          : lang === 'prs-af'
          ? 'مرجع توابع (API)'
          : lang === 'tg'
          ? 'Феҳристи тавобеъ (API)'
          : 'API Reference';
      case 'development':
        return lang === 'fa'
          ? 'معماری و توسعه'
          : lang === 'prs-af'
          ? 'معماری و انجنیری'
          : lang === 'tg'
          ? 'Меъморӣ ва таҳия'
          : 'Engineering';
      default:
        return catId;
    }
  };

  const categories = [
    { id: 'getting-started' as const, name: getCategoryTitle('getting-started'), icon: FileText },
    { id: 'tutorials' as const, name: getCategoryTitle('tutorials'), icon: BookOpen },
    { id: 'guides' as const, name: getCategoryTitle('guides'), icon: Compass },
    { id: 'api' as const, name: getCategoryTitle('api'), icon: Code2 },
    { id: 'development' as const, name: getCategoryTitle('development'), icon: Layers },
  ];

  // Group docs by category for current language (shared rule with SearchModal & search index)
  const docsForLang = useMemo(() => getSearchableDocsForLang(lang), [lang]);

  const filteredDocsForSidebar = useMemo(() => {
    const q = sidebarFilter.trim().toLowerCase();
    if (!q) return docsForLang;
    return docsForLang.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.slug.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q)
    );
  }, [docsForLang, sidebarFilter]);

  // Calculate Previous and Next documents
  const currentIndex = docsForLang.findIndex((d) => d.slug === currentDoc.slug);
  const prevDoc = currentIndex > 0 ? docsForLang[currentIndex - 1] : null;
  const nextDoc =
    currentIndex >= 0 && currentIndex < docsForLang.length - 1
      ? docsForLang[currentIndex + 1]
      : null;

  // Keyboard shortcuts: '[' previous doc, ']' next doc
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === '[' && prevDoc) {
        e.preventDefault();
        setActiveDocSlug(prevDoc.slug);
      } else if (e.key === ']' && nextDoc) {
        e.preventDefault();
        setActiveDocSlug(nextDoc.slug);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prevDoc, nextDoc, setActiveDocSlug]);

  const handleShare = () => {
    void copyShareLink(window.location.href);
  };

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const topOffset = el.getBoundingClientRect().top + window.scrollY - 92;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
      setActiveHeadingId(id);
    }
  };

  const renderedHtml = useMemo(
    () => renderMarkdownToHtml(currentDoc.content, currentDoc.slug, lang),
    [currentDoc.content, currentDoc.slug, lang]
  );

  const copiedButtonLabel =
    lang === 'fa' || lang === 'prs-af' ? 'کپی شد' : lang === 'tg' ? 'Нусха шуд' : 'Copied';
  const copyErrorLabel =
    lang === 'fa' || lang === 'prs-af' ? 'خطا در کپی' : lang === 'tg' ? 'Хатои нусха' : 'Copy failed';

  const handleArticleClick = (e: React.MouseEvent<HTMLElement>) => {
    const rawTarget = e.target as HTMLElement;

    // 1. Delegated copy button handler for rendered Markdown code blocks
    const copyBtn = rawTarget.closest<HTMLButtonElement>('button[data-pk-copy="true"]');
    if (copyBtn) {
      e.preventDefault();
      const wrap = copyBtn.closest('.pk-code-wrap');
      const codeEl = wrap?.querySelector('pre code');
      const codeText = codeEl?.textContent || '';
      if (!codeText) return;

      if (!copyBtn.dataset.originalLabel) {
        copyBtn.dataset.originalLabel = copyBtn.textContent || 'Copy';
      }

      const prevState = copyButtonStateRef.current.get(copyBtn);
      if (prevState?.timerId !== undefined) {
        window.clearTimeout(prevState.timerId);
        copyTimersRef.current.delete(prevState.timerId);
      }
      const nextToken = (prevState?.token ?? 0) + 1;
      copyButtonStateRef.current.set(copyBtn, { token: nextToken });

      void copyTextToClipboard(codeText).then((ok) => {
        const currentState = copyButtonStateRef.current.get(copyBtn);
        if (!copyBtn.isConnected || currentState?.token !== nextToken) return;
        copyBtn.removeAttribute('data-copied');
        copyBtn.removeAttribute('data-copy-error');
        if (ok) {
          copyBtn.setAttribute('data-copied', 'true');
          copyBtn.textContent = copiedButtonLabel;
        } else {
          copyBtn.setAttribute('data-copy-error', 'true');
          copyBtn.textContent = copyErrorLabel;
        }
        const timerId = window.setTimeout(() => {
          copyTimersRef.current.delete(timerId);
          const latestState = copyButtonStateRef.current.get(copyBtn);
          if (!copyBtn.isConnected || latestState?.token !== nextToken) return;
          copyBtn.removeAttribute('data-copied');
          copyBtn.removeAttribute('data-copy-error');
          copyBtn.textContent = copyBtn.dataset.originalLabel || 'Copy';
          copyButtonStateRef.current.set(copyBtn, { token: nextToken });
        }, 1800);
        copyButtonStateRef.current.set(copyBtn, { token: nextToken, timerId });
        copyTimersRef.current.add(timerId);
      });
      return;
    }

    // 2. Delegated link navigation inside rendered Markdown
    const target = rawTarget.closest('a');
    if (!target) return;
    const href = target.getAttribute('href');
    if (!href) return;

    if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:')) {
      return;
    }

    if (href.startsWith('#')) {
      e.preventDefault();
      const headingId = href.slice(1);
      scrollToHeading(headingId);
      return;
    }

    e.preventDefault();
    const hashIdx = href.indexOf('#');
    const pathAndQuery = hashIdx !== -1 ? href.slice(0, hashIdx) : href;
    const hashPart = hashIdx !== -1 ? href.slice(hashIdx + 1) : '';

    const queryIdx = pathAndQuery.indexOf('?');
    const pathPart = queryIdx !== -1 ? pathAndQuery.slice(0, queryIdx) : pathAndQuery;
    const queryPart = queryIdx !== -1 ? pathAndQuery.slice(queryIdx + 1) : '';

    const basePath = getDeploymentBasePath();
    let normalizedPath = pathPart;
    if (basePath && normalizedPath.startsWith(basePath)) {
      normalizedPath = normalizedPath.slice(basePath.length);
    }

    const cleanSlug = normalizedPath
      .replace(/^\//, '')
      .replace(/^docs\//, '')
      .replace(/^(fa|en|prs-af|tg)\/docs\//, '')
      .replace(/\.md$/, '');

    navigateToDoc(cleanSlug, lang, { query: queryPart, hash: hashPart });
  };

  const filterPlaceholder =
    lang === 'fa'
      ? 'فیلتر مستندات...'
      : lang === 'prs-af'
      ? 'فلتر رهنمودها...'
      : lang === 'tg'
      ? 'Филтри ҳуҷҷатҳо...'
      : 'Filter docs...';

  return (
    <div className="relative min-h-screen">
      {/* Reading Progress Indicator */}
      <div
        className="fixed top-16 inset-x-0 z-30 h-0.5 bg-[var(--border)]/50 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] transition-[width] duration-150 ease-out"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Mobile Sidebar Toggle Bar */}
        <div className="lg:hidden mb-6 flex items-center justify-between gap-3 p-3 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-primary)] min-w-0">
            <BookOpen className="w-4 h-4 text-[var(--primary)] shrink-0" />
            <span className="truncate">{currentDoc.title}</span>
          </div>
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            aria-expanded={mobileSidebarOpen}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--text-primary)] cursor-pointer shrink-0 min-h-[44px]"
          >
            {mobileSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{t.docs.tableOfContents}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left / Start Sidebar: Doc Tree grouped by Category */}
          <aside
            className={`lg:col-span-3 lg:sticky lg:top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pe-2 ${
              mobileSidebarOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            {/* Quick Sidebar Filter */}
            <div className="relative mb-5">
              <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" aria-hidden="true" />
              <input
                type="search"
                value={sidebarFilter}
                onChange={(e) => setSidebarFilter(e.target.value)}
                placeholder={filterPlaceholder}
                aria-label={filterPlaceholder}
                className="pk-input-lab w-full min-h-[44px] ps-9 pe-3 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            <nav className="space-y-4 text-sm" aria-label={t.nav.docs}>
              {categories.map((cat) => {
                const Icon = cat.icon;
                const catDocs = filteredDocsForSidebar.filter((d) => d.category === cat.id);
                if (catDocs.length === 0) return null;

                const isFiltering = sidebarFilter.trim().length > 0;
                const isExpanded = isFiltering || Boolean(expandedGroups[cat.id]);

                return (
                  <div key={cat.id} className="space-y-1.5">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedGroups((prev) => ({ ...prev, [cat.id]: !prev[cat.id] }))
                      }
                      className="w-full flex items-center justify-between gap-2 text-[11px] font-semibold font-mono uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-primary)] px-2 py-2 min-h-[44px] rounded-lg hover:bg-[var(--background-secondary)]/60 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Icon className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" />
                        <span className="truncate">{cat.name}</span>
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] font-mono tabular-nums opacity-70">
                          {catDocs.length}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isExpanded ? 'rotate-0' : '-rotate-90 rtl:rotate-90'
                          }`}
                        />
                      </span>
                    </button>

                    {isExpanded && (
                      <ul className="space-y-0.5 border-s border-[var(--border)] ms-3.5 ps-2.5">
                        {catDocs.map((doc) => {
                          const isActive = currentDoc.slug === doc.slug;
                          return (
                            <li key={doc.id}>
                              <button
                                type="button"
                                aria-current={isActive ? 'page' : undefined}
                                onClick={() => {
                                  setActiveDocSlug(doc.slug);
                                  setMobileSidebarOpen(false);
                                }}
                                className={`w-full text-start px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer flex items-center truncate min-h-[44px] ${
                                  isActive
                                    ? 'bg-[var(--primary-surface)] text-[var(--primary)] font-semibold'
                                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--background-secondary)]/70 font-medium'
                                }`}
                              >
                                <span className="truncate">{doc.title}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}

              {filteredDocsForSidebar.length === 0 && (
                <p className="text-xs text-[var(--text-muted)] px-2 py-4">
                  {t.search.noResults}
                </p>
              )}
            </nav>
          </aside>

          {/* Main Documentation Article Container (single <main> landmark lives in App.tsx) */}
          <div className="lg:col-span-6 xl:col-span-7 bg-[var(--surface)] rounded-2xl border border-[var(--border)] p-5 sm:p-8 lg:p-10 min-w-0">
            {/* Breadcrumb Navigation */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] mb-5 flex-wrap"
            >
              <button
                type="button"
                onClick={() => setActiveDocSlug('index')}
                className="hover:text-[var(--primary)] transition-colors cursor-pointer min-h-[44px] inline-flex items-center"
              >
                {t.nav.docs}
              </button>
              <ChevronRight className="w-3 h-3 rtl:rotate-180 shrink-0" />
              <span>{getCategoryTitle(currentDoc.category)}</span>
              <ChevronRight className="w-3 h-3 rtl:rotate-180 shrink-0" />
              <span className="text-[var(--text-primary)] font-medium">
                {currentDoc.title}
              </span>
            </nav>

            {/* Inline 4-Language Switcher & Share Action */}
            <div className="flex items-center justify-between pb-5 mb-8 border-b border-[var(--border)] flex-wrap gap-3">
              <div
                className="flex items-center gap-1 flex-wrap"
                role="group"
                aria-label={isRtl ? 'انتخاب زبان' : lang === 'tg' ? 'Интихоби забон' : 'Select language'}
              >
                {SUPPORTED_LANG_PREFIXES.map((code) => {
                  const loc = LOCALES[code];
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      aria-pressed={active}
                      className={`px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer min-h-[44px] min-w-[44px] inline-flex items-center justify-center ${
                        active
                          ? 'bg-[var(--primary-surface)] text-[var(--primary)] font-semibold border border-[var(--primary)]/25'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--background-secondary)]/70 border border-transparent'
                      }`}
                    >
                      {loc.nameNative}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleShare}
                aria-live="polite"
                className={`px-3 py-2 rounded-lg text-xs flex items-center justify-center gap-1.5 cursor-pointer min-h-[44px] min-w-[44px] transition-colors shrink-0 ${
                  shareStatus === 'copied'
                    ? 'text-[var(--success)] bg-[var(--success-surface)]'
                    : shareStatus === 'error'
                    ? 'text-[var(--error)] bg-[var(--error-surface)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--background-secondary)]/70'
                }`}
                title={t.docs.shareLink}
                aria-label={t.docs.shareLink}
              >
                {shareStatus === 'copied' ? (
                  <Check className="w-3.5 h-3.5 pk-copy-pop" aria-hidden="true" />
                ) : shareStatus === 'error' ? (
                  <AlertCircle className="w-3.5 h-3.5 pk-copy-pop" aria-hidden="true" />
                ) : (
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {shareStatus === 'copied'
                    ? t.docs.linkCopied
                    : shareStatus === 'error'
                    ? copyErrorLabel
                    : t.docs.shareLink}
                </span>
              </button>
            </div>

            {/* Explicit Missing-Translation / Fallback Notice */}
            {isFallback && (
              <div
                className="mb-8 p-4 rounded-xl border border-[var(--warning)]/30 bg-[var(--warning-surface)] text-[var(--text-primary)] text-xs sm:text-sm flex items-start gap-3"
                role="status"
              >
                <AlertTriangle className="w-4 h-4 text-[var(--warning)] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-semibold">
                    {lang === 'fa'
                      ? 'ترجمه فارسی این سند موجود نیست'
                      : lang === 'prs-af'
                      ? 'ترجمه دری این سند موجود نمی‌باشد'
                      : lang === 'tg'
                      ? 'Тарҷумаи тоҷикии ин ҳуҷҷат мавҷуд нест'
                      : 'Translation unavailable in requested language'}
                  </p>
                  <p className="text-[var(--text-secondary)] leading-relaxed text-xs">
                    {lang === 'fa'
                      ? `این سند فنی تخصصی در حال حاضر به زبان اصلی (${contentLoc.nameNative}) نمایش داده می‌شود و جهت نمایش بر اساس زبان اصلی تنظیم شده است.`
                      : lang === 'prs-af'
                      ? `این سند تخنیکی فعلاً به لسان اصلی (${contentLoc.nameNative}) نمایش داده می‌شود.`
                      : lang === 'tg'
                      ? `Ин санади техникӣ ҳоло бо забони аслӣ (${contentLoc.nameNative}) намоиш дода мешавад.`
                      : `This document is currently displayed in ${contentLoc.nameEnglish} (${contentLoc.nameNative}).`}
                  </p>
                </div>
              </div>
            )}

            {/* Document Markdown Body */}
            <motion.article
              key={currentDoc.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={handleArticleClick}
              dir={contentLoc.direction}
              lang={contentLoc.locale}
              className="max-w-none markdown-body"
              dangerouslySetInnerHTML={{ __html: renderedHtml }}
            />

            {/* Previous / Next Document Navigation */}
            <div className="mt-12 pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-3">
              {prevDoc ? (
                <button
                  type="button"
                  onClick={() => setActiveDocSlug(prevDoc.slug)}
                  className="p-4 rounded-xl border border-[var(--border)] hover:border-[var(--primary)]/60 hover:bg-[var(--surface-elevated)] text-start transition-colors cursor-pointer flex flex-col justify-between min-h-[72px]"
                >
                  <span className="text-xs text-[var(--text-muted)] mb-1 flex items-center gap-1">
                    {isRtl ? (
                      <ChevronRight className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronLeft className="w-3.5 h-3.5" />
                    )}
                    <span>{t.docs.prevDoc}</span>
                  </span>
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {prevDoc.title}
                  </span>
                </button>
              ) : (
                <div />
              )}

              {nextDoc ? (
                <button
                  type="button"
                  onClick={() => setActiveDocSlug(nextDoc.slug)}
                  className="p-4 rounded-xl border border-[var(--border)] hover:border-[var(--primary)]/60 hover:bg-[var(--surface-elevated)] text-end transition-colors cursor-pointer flex flex-col justify-between min-h-[72px]"
                >
                  <span className="text-xs text-[var(--text-muted)] mb-1 flex items-center justify-end gap-1">
                    <span>{t.docs.nextDoc}</span>
                    {isRtl ? (
                      <ChevronLeft className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" />
                    )}
                  </span>
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {nextDoc.title}
                  </span>
                </button>
              ) : (
                <div />
              )}
            </div>
          </div>

          {/* Right / End Sidebar: In-Page Table of Contents */}
          <aside className="hidden lg:col-span-3 xl:col-span-2 lg:sticky lg:top-24 lg:block space-y-3">
            <span className="text-[11px] font-semibold font-mono uppercase tracking-wider text-[var(--text-muted)] block">
              {t.docs.onThisPage}
            </span>

            {currentDoc.headings.length === 0 ? (
              <span className="text-xs text-[var(--text-muted)]">
                {isRtl ? 'سرتیتر دیگری موجود نیست' : 'No sections'}
              </span>
            ) : (
              <ul className="space-y-1 text-xs text-[var(--text-secondary)] border-s border-[var(--border)] ps-3">
                {currentDoc.headings.map((h) => {
                  const isActive = activeHeadingId === h.id;
                  return (
                    <li
                      key={h.id}
                      style={{ paddingInlineStart: `${Math.max(0, h.level - 1) * 10}px` }}
                    >
                      <button
                        type="button"
                        onClick={() => scrollToHeading(h.id)}
                        className={`text-start hover:text-[var(--primary)] transition-colors cursor-pointer truncate max-w-full flex items-center min-h-[44px] py-1.5 ${
                          isActive ? 'text-[var(--primary)] font-semibold' : ''
                        }`}
                      >
                        {h.text}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
