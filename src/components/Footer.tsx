import React from 'react';
import { Github, ArrowUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { REPO_METADATA } from '../data/repoMetadata';
import { getTranslations } from '../i18n/translations';
import { LOCALES, SUPPORTED_LANG_PREFIXES } from '../i18n/config';
import { hasVerifiedSiteUrl } from '../config/site';

export function Footer() {
  const { lang, setLang, setRoute, navigateToDoc, isSearchOpen } = useApp();
  const t = getTranslations(lang);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="border-t border-[var(--border)] bg-[var(--background)] text-[var(--text-secondary)]"
      inert={isSearchOpen || undefined}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src={`${import.meta.env.BASE_URL}parsikit-logo.png`}
                alt="ParsiKit"
                className="w-8 h-8 object-contain"
                width="32"
                height="32"
              />
              <span className="font-bold text-lg text-[var(--text-primary)] tracking-tight">
                ParsiKit
              </span>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
              {t.footer.description}
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] tabular-nums">
              <span>v{REPO_METADATA.version}</span>
              <span aria-hidden="true">·</span>
              <span>Python {REPO_METADATA.pythonRequirement}</span>
              <span aria-hidden="true">·</span>
              <span>{REPO_METADATA.license}</span>
            </div>

            <div className="pt-1 flex items-center gap-4 text-xs font-medium flex-wrap">
              <a
                href={REPO_METADATA.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>
              <a
                href={REPO_METADATA.pyPiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-1 text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors font-mono"
              >
                PyPI
              </a>
              <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>
              <a
                href="https://opensource.org/licenses/MIT"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors"
              >
                MIT License
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold text-[var(--text-primary)]">
              {t.footer.navHeading}
            </h2>
            <ul className="space-y-0.5 text-sm">
              <li>
                <button type="button" onClick={() => setRoute('home')} className="hover:text-[var(--primary)] transition-colors cursor-pointer min-h-[44px] inline-flex items-center">
                  {t.footer.overview}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setRoute('docs')} className="hover:text-[var(--primary)] transition-colors cursor-pointer min-h-[44px] inline-flex items-center">
                  {t.footer.docsHub}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setRoute('playground')} className="hover:text-[var(--primary)] transition-colors cursor-pointer min-h-[44px] inline-flex items-center">
                  {t.footer.playground}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setRoute('architecture')} className="hover:text-[var(--primary)] transition-colors cursor-pointer min-h-[44px] inline-flex items-center">
                  {t.footer.architecture}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setRoute('changelog')} className="hover:text-[var(--primary)] transition-colors cursor-pointer min-h-[44px] inline-flex items-center">
                  {t.footer.changelog}
                </button>
              </li>
            </ul>
          </div>

          {/* Documentation */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold text-[var(--text-primary)]">
              {t.footer.docsHeading}
            </h2>
            <ul className="space-y-0.5 text-sm">
              <li>
                <button type="button" onClick={() => navigateToDoc('installation')} className="hover:text-[var(--primary)] transition-colors cursor-pointer min-h-[44px] inline-flex items-center">
                  {t.footer.installGuide}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateToDoc('quickstart')} className="hover:text-[var(--primary)] transition-colors cursor-pointer min-h-[44px] inline-flex items-center">
                  {t.footer.quickstart}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateToDoc('tutorials/text_processing')} className="hover:text-[var(--primary)] transition-colors cursor-pointer min-h-[44px] inline-flex items-center">
                  {t.footer.textTutorial}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateToDoc('tutorials/validation')} className="hover:text-[var(--primary)] transition-colors cursor-pointer min-h-[44px] inline-flex items-center">
                  {t.footer.validationTutorial}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateToDoc('tutorials/datetime')} className="hover:text-[var(--primary)] transition-colors cursor-pointer min-h-[44px] inline-flex items-center">
                  {t.footer.datetimeTutorial}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateToDoc('api/index')} className="hover:text-[var(--primary)] transition-colors cursor-pointer min-h-[44px] inline-flex items-center">
                  {t.footer.apiReference}
                </button>
              </li>
            </ul>
          </div>

          {/* Community & Languages */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-3">
              <h2 className="text-xs font-semibold text-[var(--text-primary)]">
                {t.footer.projectHeading}
              </h2>
              <ul className="space-y-0.5 text-sm">
                <li>
                  <a href="https://github.com/MRThugh" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--primary)] transition-colors min-h-[44px] inline-flex items-center">
                    Ali Kamrani (MRThugh)
                  </a>
                </li>
                <li>
                  <a href="https://github.com/MRThugh/ParsiKit/issues" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--primary)] transition-colors min-h-[44px] inline-flex items-center">
                    {t.footer.issues}
                  </a>
                </li>
                <li>
                  <button type="button" onClick={() => navigateToDoc('development/contributing')} className="hover:text-[var(--primary)] transition-colors cursor-pointer min-h-[44px] inline-flex items-center">
                    {t.footer.contributing}
                  </button>
                </li>
                {hasVerifiedSiteUrl() && (
                  <li>
                    <a
                      href={`${import.meta.env.BASE_URL}sitemap.xml`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--primary)] transition-colors font-mono text-xs min-h-[44px] inline-flex items-center"
                    >
                      sitemap.xml
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <div className="space-y-2">
              <h2 className="text-xs font-semibold text-[var(--text-primary)]">
                {t.nav.language}
              </h2>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                {SUPPORTED_LANG_PREFIXES.map((code) => {
                  const isCurrent = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      aria-current={isCurrent ? 'true' : undefined}
                      className={`cursor-pointer transition-colors py-2 px-2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg ${
                        isCurrent
                          ? 'text-[var(--primary)] font-semibold underline underline-offset-4'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {LOCALES[code].nameNative}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <span>© {new Date().getFullYear()} ParsiKit · {t.footer.copyright}</span>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer min-h-[44px] px-2 rounded-lg hover:bg-[var(--background-secondary)]"
            aria-label={t.footer.backToTop}
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
