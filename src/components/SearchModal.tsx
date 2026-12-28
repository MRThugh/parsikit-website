import React, { useState, useEffect, useRef } from 'react';
import { Search, X, BookOpen, ChevronRight, FileText, Code2, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { searchDocumentation, type SearchResult } from '../lib/search';
import { modalOverlayVariants, modalPanelVariants } from '../lib/motion';
import { getTranslations } from '../i18n/translations';
import { ALL_DOCS } from '../data/docsManifest';

export function SearchModal() {
  const { isSearchOpen, closeSearch, navigateToDoc, lang, isRtl } = useApp();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const t = getTranslations(lang);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
      setQuery('');
      setResults([]);
      setSelectedIndex(0);
    }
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

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeSearch();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (results.length > 0 ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[selectedIndex]) {
        handleSelect(results[selectedIndex]);
      }
    }
  };

  const handleSelect = (item: SearchResult) => {
    navigateToDoc(item.doc.slug, item.doc.lang);
    closeSearch();
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'api':
        return <Code2 className="w-4 h-4 text-[var(--primary)] shrink-0" />;
      case 'tutorials':
        return <BookOpen className="w-4 h-4 text-[var(--accent)] shrink-0" />;
      case 'guides':
        return <Compass className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />;
      default:
        return <FileText className="w-4 h-4 text-[var(--success)] shrink-0" />;
    }
  };

  const totalDocsCount = ALL_DOCS.filter((d) => d.lang === lang).length;

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t.search.title}
          variants={modalOverlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-start justify-center pt-12 md:pt-20 px-4 bg-[var(--overlay)] backdrop-blur-sm"
          onClick={closeSearch}
        >
          <motion.div
            ref={dialogRef}
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full max-w-2xl rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
          >
            {/* Search Input Bar */}
            <div className="flex items-center px-4 py-3 border-b border-[var(--border)] focus-within:border-[var(--primary)] focus-within:bg-[var(--surface-elevated)]/40 transition-colors gap-3">
              <Search className="w-4 h-4 text-[var(--primary)] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.search.placeholder}
                aria-label={t.search.title}
                className="flex-1 bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm md:text-base outline-none min-h-[42px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--background-secondary)] transition-colors cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <kbd className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-mono rounded border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)]">
                ESC
              </kbd>
            </div>

            {/* Results List */}
            <div
              role="listbox"
              className="flex-1 overflow-y-auto p-2 divide-y divide-[var(--border)]/50"
            >
              {query.trim().length > 0 && results.length === 0 && (
                <div className="p-8 text-center text-[var(--text-secondary)] text-sm">
                  <p>{t.search.noResults}</p>
                </div>
              )}

              {results.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={item.doc.id + idx}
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
                        <ChevronRight className="w-3 h-3 rtl:rotate-180 shrink-0" />
                        <span>{item.matchedHeading}</span>
                      </div>
                    )}

                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                      {item.snippet}
                    </p>
                  </button>
                );
              })}

              {!query.trim() && (
                <div className="p-6 text-center text-xs text-[var(--text-muted)] space-y-3">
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
                        onClick={() => setQuery(tag)}
                        className="px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--primary)]/50 text-[var(--text-primary)] transition-colors cursor-pointer min-h-[34px]"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer shortcuts */}
            <div className="px-4 py-2.5 border-t border-[var(--border)] bg-[var(--surface-elevated)] flex items-center justify-between text-[11px] text-[var(--text-muted)] gap-2 flex-wrap">
              <div className="flex items-center gap-3">
                <span>{isRtl ? 'پیمایش با کلیدهای جهت‌نما' : 'Arrow keys to navigate'}</span>
                <span>·</span>
                <span>{isRtl ? 'انتخاب با اینتر' : 'Enter to open'}</span>
              </div>
              <span className="font-mono text-[10px] tabular-nums">
                {totalDocsCount} {isRtl ? 'سند در دسترس' : 'docs indexed'}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
