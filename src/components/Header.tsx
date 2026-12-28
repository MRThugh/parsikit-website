import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Github,
  Sun,
  Moon,
  Menu,
  X,
  Languages,
  Check,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { type PageRoute, type AppLang } from '../lib/router';
import { LOCALES } from '../i18n/config';
import { getTranslations } from '../i18n/translations';
import { REPO_METADATA } from '../data/repoMetadata';

export function Header() {
  const { lang, setLang, theme, toggleTheme, route, setRoute, openSearch, isRtl } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const langButtonRef = useRef<HTMLButtonElement>(null);

  const t = getTranslations(lang);

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'docs', label: t.nav.docs },
    { id: 'playground', label: t.nav.playground },
    { id: 'architecture', label: t.nav.architecture },
    { id: 'changelog', label: t.nav.changelog },
  ];

  const handleNavClick = (targetRoute: PageRoute) => {
    setRoute(targetRoute);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const languagesList: { code: AppLang; label: string; short: string; scriptHint: string }[] = [
    { code: 'fa', label: LOCALES.fa.nameNative, short: LOCALES.fa.shortCode, scriptHint: 'فارسی (ایران)' },
    { code: 'en', label: LOCALES.en.nameNative, short: LOCALES.en.shortCode, scriptHint: 'English' },
    { code: 'prs-af', label: LOCALES['prs-af'].nameNative, short: LOCALES['prs-af'].shortCode, scriptHint: 'فارسی دری' },
    { code: 'tg', label: LOCALES.tg.nameNative, short: LOCALES.tg.shortCode, scriptHint: 'Тоҷикӣ (Кириллӣ)' },
  ];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && langMenuOpen) {
        setLangMenuOpen(false);
        langButtonRef.current?.focus();
      }
    };

    if (langMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [langMenuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--background)]/92 backdrop-blur-md border-b border-[var(--border)] transition-colors">
      <a href="#main-content" className="skip-to-content">
        {isRtl ? 'رفتن به محتوای اصلی' : lang === 'tg' ? 'Гузариш ба муҳтавои асосӣ' : 'Skip to main content'}
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Clean Single-Line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 shrink-0 rounded-lg py-1 cursor-pointer hover:opacity-85 transition-opacity min-h-[40px] whitespace-nowrap"
          aria-label="ParsiKit Home"
        >
          <img
            src={`${import.meta.env.BASE_URL}parsikit-logo.png`}
            alt="ParsiKit"
            className="w-7 h-7 object-contain shrink-0"
            width="28"
            height="28"
          />
          <span className="font-bold text-[17px] tracking-tight text-[var(--text-primary)] whitespace-nowrap">
            ParsiKit
          </span>
        </button>

        {/* Zone 2: Primary Typography Navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isActive = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative text-sm py-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] flex items-center ${
                  isActive
                    ? 'text-[var(--text-primary)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    className="absolute bottom-0 inset-x-0 h-[2px] bg-[var(--primary)]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Minimal Utility Controls */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--surface)] hover:bg-[var(--surface-elevated)] border border-[var(--border)] transition-colors cursor-pointer min-h-[38px] whitespace-nowrap shrink-0"
            aria-label={t.nav.searchDocs}
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden xl:inline">{t.nav.searchDocs}</span>
            <kbd className="hidden sm:inline text-[10px] font-mono text-[var(--text-muted)] px-1 rounded bg-[var(--background-secondary)]">
              ⌘K
            </kbd>
          </button>

          {/* 4-Language Selector */}
          <div className="relative" ref={langMenuRef}>
            <button
              ref={langButtonRef}
              type="button"
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--background-secondary)] transition-colors cursor-pointer min-h-[38px] whitespace-nowrap shrink-0"
              aria-label="Select Language"
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
            >
              <Languages className="w-4 h-4 shrink-0" />
              <span className="font-semibold">{LOCALES[lang]?.shortCode || lang}</span>
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  role="listbox"
                  aria-label={t.nav.language}
                  className="absolute top-full mt-2 end-0 w-52 rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)] p-1.5 z-50"
                >
                  <div className="px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-muted)] border-b border-[var(--border)] mb-1">
                    {t.nav.language}
                  </div>
                  {languagesList.map((l) => {
                    const isSelected = lang === l.code;
                    return (
                      <button
                        key={l.code}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setLang(l.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full text-start px-2.5 py-2 rounded-lg transition-colors flex items-center justify-between cursor-pointer min-h-[40px] ${
                          isSelected
                            ? 'bg-[var(--primary-surface)] text-[var(--primary)] font-semibold'
                            : 'text-[var(--text-primary)] hover:bg-[var(--background-secondary)]'
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold">{l.label}</span>
                          <span className="text-[11px] text-[var(--text-muted)]">{l.scriptHint}</span>
                        </div>
                        {isSelected ? (
                          <Check className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <span className="text-[10px] font-mono text-[var(--text-muted)]">
                            {l.short}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={theme === 'dark'}
            onClick={toggleTheme}
            className="pk-theme-switch"
            dir="ltr"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <span className="sr-only">
              {theme === 'dark' ? 'Dark mode enabled' : 'Light mode enabled'}
            </span>
            <span className="w-full flex items-center justify-between px-1 text-[var(--text-muted)]" aria-hidden="true">
              <Sun className="w-3 h-3" />
              <Moon className="w-3 h-3" />
            </span>
            <span className="pk-theme-switch-thumb" aria-hidden="true">
              {theme === 'dark' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            </span>
          </button>

          <a
            href={REPO_METADATA.repository}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--background-secondary)] transition-colors min-h-[38px] min-w-[38px] items-center justify-center shrink-0"
            aria-label="GitHub Repository"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--background-secondary)] transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center shrink-0"
            aria-expanded={mobileMenuOpen}
            aria-label={isRtl ? 'منوی اصلی' : 'Toggle main menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[var(--border)] bg-[var(--background)] px-4 pt-3 pb-5 space-y-1 overflow-hidden"
          >
            <nav aria-label="Mobile Navigation" className="space-y-1">
              {navItems.map((item) => {
                const isActive = route === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-start px-3 py-2.5 rounded-lg text-sm transition-colors cursor-pointer min-h-[44px] ${
                      isActive
                        ? 'bg-[var(--primary-surface)] text-[var(--primary)] font-semibold'
                        : 'text-[var(--text-primary)] hover:bg-[var(--background-secondary)] font-medium'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="pt-3 mt-3 border-t border-[var(--border)]">
              <span className="text-xs font-medium text-[var(--text-muted)] block mb-2">
                {t.nav.language}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {languagesList.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => {
                      setLang(l.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between min-h-[42px] transition-colors cursor-pointer border ${
                      lang === l.code
                        ? 'bg-[var(--primary)] text-white dark:text-[#0B1412] border-[var(--primary)] font-semibold'
                        : 'bg-[var(--surface)] text-[var(--text-primary)] border-[var(--border)]'
                    }`}
                  >
                    <span>{l.label}</span>
                    <span className="text-[10px] font-mono opacity-80">{l.short}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--text-muted)]">
              <a
                href={REPO_METADATA.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[var(--text-primary)] min-h-[40px]"
              >
                <Github className="w-4 h-4" />
                <span>MRThugh/ParsiKit</span>
              </a>
              <span className="font-mono tabular-nums">v{REPO_METADATA.version}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
