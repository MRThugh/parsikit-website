import React, { useState, useEffect, useRef, useId, useMemo } from 'react';
import { Search, X, BookOpen, ChevronRight, FileText, Code2, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { searchDocumentation, getSearchableDocsForLang, type SearchResult } from '../lib/search';
import { modalOverlayVariants, modalPanelVariants } from '../lib/motion';
import { getTranslations } from '../i18n/translations';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function SearchModal() {
  const { isSearchOpen, closeSearch, navigateToDoc, lang, isRtl } = useApp();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const listboxId = useId();
  const titleId = useId();

  const t = getTranslations(lang);
  const searchableDocsCount = useMemo(() => getSearchableDocsForLang(lang).length, [lang]);

  // Lock body scroll, store/restore trigger focus, and manage initial focus safely
  useEffect(() => {
    if (!isSearchOpen) return;

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    setQuery('');
    setResults([]);
    setSelectedIndex(0);

    const timerId = window.setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 40);

    return () => {
      window.clearTimeout(timerId);
      document.body.style.overflow = prevOverflow;
      const target = previouslyFocusedRef.current;
      previouslyFocusedRef.current = null;
      if (target && target.isConnected && typeof target.focus === 'function') {
        window.requestAnimationFrame(() => {
          target.focus({ preventScroll: true });
        });
      }
    };
  }, [isSearchOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setSelectedIndex(0);
      return;
    }
    const res = searchDocumentation(query, lang);
    setResults(res);
    setSelectedIndex(0);
  }, [query, lang]);

  // Global Escape + Tab focus trap while dialog is open
  useEffect(() => {
    if (!isSearchOpen) return;

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeSearch();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);

        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (!dialogRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
          return;
        }

        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => document.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isSearchOpen, closeSearch]);

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (results.length > 0 ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      if (results[selectedIndex]) {
        e.preventDefault();
        handleSelect(results[selectedIndex]);
      }
    }
  };

  const handleSelect = (item: SearchResult) => {
    navigateToDoc(item.doc.slug, item.doc.lang, item.matchedHeadingId ? { hash: item.matchedHeadingId } : undefined);
    closeSearch();
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'api':
        return <Code2 className="w-4 h-4 text-[var(--primary)] shrink-0" aria-hidden="true" />;
      case 'tutorials':
        return <BookOpen className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />;
      case 'guides':
        return <Compass className="w-4 h-4 text-[var(--text-secondary)] shrink-0" aria-hidden="true" />;
      default:
        return <FileText className="w-4 h-4 text-[var(--success)] shrink-0" aria-hidden="true" />;
    }
  };

  const hasQuery = query.trim().length > 0;
  const hasResults = results.length > 0;
  const activeOptionId = hasResults && results[selectedIndex] ? `${listboxId}-opt-${selectedIndex}` : undefined;

  const liveAnnouncement = !hasQuery
    ? ''
    : hasResults
    ? isRtl
      ? `${results.length} نتیجه یافت شد`
      : lang === 'tg'
      ? `${results.length} натиҷа ёфт шуд`
      : `${results.length} result${results.length === 1 ? '' : 's'} found`
    : t.search.noResults;

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          variants={modalOverlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-start justify-center pt-3 sm:pt-10 md:pt-16 pb-3 [@media(max-height:520px)]:pt-2 [@media(max-height:520px)]:pb-2 px-3 sm:px-4 bg-[var(--overlay)] backdrop-blur-sm"
          onClick={closeSearch}
        >
          <motion.div
            ref={dialogRef}
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full max-w-2xl rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-[var(--shadow-elevated)] overflow-hidden flex flex-col max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-5rem)] [@media(max-height:520px)]:max-h-[calc(100dvh-1rem)]"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id={titleId} className="sr-only">
              {t.search.title}
            </h2>

            <div className="sr-only" aria-live="polite" aria-atomic="true">
              {liveAnnouncement}
            </div>

            {/* Search Input Bar */}
            <div className="flex items-center px-3 sm:px-4 py-1.5 [@media(max-height:520px)]:py-1 border-b border-[var(--border)] focus-within:border-[var(--primary)] focus-within:bg-[var(--surface-elevated)]/40 transition-colors gap-1.5 sm:gap-2 shrink-0">
              <Search className="w-4 h-4 text-[var(--primary)] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded={hasResults}
                aria-controls={hasResults ? listboxId : undefined}
                aria-activedescendant={activeOptionId}
                aria-autocomplete="list"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={t.search.placeholder}
                aria-label={t.search.title}
                className="flex-1 min-w-0 bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm md:text-base outline-none min-h-[44px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  className="rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--background-secondary)] transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={closeSearch}
                className="inline-flex items-center justify-center px-2.5 min-h-[44px] min-w-[44px] text-[11px] font-mono rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer shrink-0"
                aria-label="Close search"
              >
                <span className="hidden sm:inline">ESC</span>
                <X className="w-4 h-4 sm:hidden" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-2">
              {hasResults && (
                <div
                  id={listboxId}
                  role="listbox"
                  aria-label={t.search.title}
                  className="divide-y divide-[var(--border)]/50"
                >
                  {results.map((item, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={item.doc.id + idx}
                        id={`${listboxId}-opt-${idx}`}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleSelect(item)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full text-start p-3.5 rounded-xl transition-colors flex flex-col gap-1 cursor-pointer min-h-[44px] border ${
                          isSelected
                            ? 'bg-[var(--primary-surface)] border-[var(--primary)]/25'
                            : 'hover:bg-[var(--surface-elevated)] border-transparent'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            {getCategoryIcon(item.doc.category)}
                            <span className="font-semibold text-sm text-[var(--text-primary)] truncate">
                              {item.doc.title}
                            </span>
                          </div>
                          <span className="text-[11px] text-[var(--text-muted)] uppercase tracking-wider font-mono shrink-0">
                            {item.doc.category}
                          </span>
                        </div>

                        {item.matchedHeading && (
                          <div className="text-xs text-[var(--primary)] font-medium flex items-center gap-1">
                            <ChevronRight className="w-3 h-3 rtl:rotate-180 shrink-0" aria-hidden="true" />
                            <span>{item.matchedHeading}</span>
                          </div>
                        )}

                        <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                          {item.snippet}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}

              {hasQuery && !hasResults && (
                <div role="status" className="p-8 text-center text-[var(--text-secondary)] text-sm">
                  <p>{t.search.noResults}</p>
                </div>
              )}

              {!hasQuery && (
                <div className="p-4 sm:p-6 [@media(max-height:520px)]:p-3 text-center text-xs text-[var(--text-muted)] space-y-3">
                  <p className="font-medium text-[var(--text-secondary)]">
                    {isRtl ? 'موضوعات پیشنهادی:' : 'Suggested topics:'}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {(isRtl
                      ? ['کد ملی', 'تذکره', 'نیم‌فاصله', 'کارت بانکی', 'تقویم جلالی', 'شماره تماس', 'تبدیل به تومان']
                      : ['National Code', 'ZWNJ', 'Bank Card', 'Jalali Calendar', 'Currency', 'Models', 'Тақвим']
                    ).map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          setQuery(tag);
                          inputRef.current?.focus();
                        }}
                        className="px-3.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--primary)]/50 text-[var(--text-primary)] transition-colors cursor-pointer min-h-[44px] min-w-[44px] inline-flex items-center justify-center"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer shortcuts */}
            <div className="px-4 py-2 [@media(max-height:520px)]:py-1.5 border-t border-[var(--border)] bg-[var(--surface-elevated)] flex items-center justify-between text-[11px] text-[var(--text-muted)] gap-2 flex-wrap shrink-0">
              <div className="flex items-center gap-3 [@media(max-height:520px)]:hidden">
                <span>{isRtl ? 'پیمایش با کلیدهای جهت‌نما' : 'Arrow keys to navigate'}</span>
                <span aria-hidden="true">·</span>
                <span>{isRtl ? 'انتخاب با اینتر' : 'Enter to open'}</span>
              </div>
              <span className={`text-[11px] tabular-nums ${isRtl ? '' : 'font-mono text-[10px]'}`}>
                {searchableDocsCount} {isRtl ? 'سند در دسترس' : 'docs indexed'}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
