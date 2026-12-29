import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ExternalLink,
  Languages,
  Maximize2,
  Minimize2,
  RefreshCw,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { type AppLang } from '../lib/router';
import { getDeploymentBasePath } from '../config/site';
import { getTranslations } from '../i18n/translations';

interface ArchitectureDiagramConfig {
  lang: AppLang;
  label: string;
  regionLabel: string;
  dir: 'rtl' | 'ltr';
  htmlLang: string;
  fileName: string;
  accessibleTitle: string;
  accessibleDescription: string;
}

const ARCHITECTURE_DIAGRAMS: readonly ArchitectureDiagramConfig[] = [
  {
    lang: 'fa',
    label: 'فارسی',
    regionLabel: 'fa',
    dir: 'rtl',
    htmlLang: 'fa',
    fileName: 'parsikit-architecture.fa.svg',
    accessibleTitle: 'نقشه تعاملی معماری داخلی پارسی‌کیت — فارسی (ایران)',
    accessibleDescription:
      'نمودار معماری برداری ۳۲۰۰ در ۲۰۴۰ با قابلیت بزرگ‌نمایی، برجسته‌سازی وابستگی‌ها با ماوس، انتخاب ماژول‌ها و نمایش جریان‌های اجرایی متحرک.',
  },
  {
    lang: 'prs-af',
    label: 'دری',
    regionLabel: 'fa-AF',
    dir: 'rtl',
    htmlLang: 'fa-AF',
    fileName: 'parsikit-architecture.fa-AF.svg',
    accessibleTitle: 'نقشه تعاملی معماری داخلی پارسی‌کیت — دری (افغانستان)',
    accessibleDescription:
      'نمودار معماری برداری ۳۲۰۰ در ۲۰۴۰ با قابلیت کلان‌نمایی، نمایش ارتباط‌های وابستگی، انتخاب ماژول‌ها و انیمیشن‌های زنده جریان‌های اجرایی.',
  },
  {
    lang: 'en',
    label: 'English',
    regionLabel: 'en',
    dir: 'ltr',
    htmlLang: 'en',
    fileName: 'parsikit-architecture.en.svg',
    accessibleTitle: 'ParsiKit interactive internal architecture blueprint — English',
    accessibleDescription:
      'Vector 3200 by 2040 architecture diagram with interactive hover edge highlighting, pinned module inspector panels, view switching, and animated runtime pipelines.',
  },
  {
    lang: 'tg',
    label: 'Тоҷикӣ',
    regionLabel: 'tg',
    dir: 'ltr',
    htmlLang: 'tg',
    fileName: 'parsikit-architecture.tg.svg',
    accessibleTitle: 'Нақшаи интерактивии меъмории дохилии ParsiKit — Тоҷикӣ',
    accessibleDescription:
      'Диаграммаи вектории 3200 ба 2040 бо нишондиҳандаи пайвастҳои вобастагӣ, панели тафсилоти модулҳо, намоишҳои гуногун ва аниматсияи ҷараёнҳои иҷроӣ.',
  },
] as const;

const DIAGRAM_MAP: Record<AppLang, ArchitectureDiagramConfig> = {
  fa: ARCHITECTURE_DIAGRAMS[0],
  'prs-af': ARCHITECTURE_DIAGRAMS[1],
  en: ARCHITECTURE_DIAGRAMS[2],
  tg: ARCHITECTURE_DIAGRAMS[3],
};

const ZOOM_STEPS = [100, 125, 150, 175, 200, 250] as const;

type LoadState = 'loading' | 'loaded' | 'error';

export function ArchitectureBlueprintViewer() {
  const { lang: siteLang, isRtl } = useApp();
  const t = getTranslations(siteLang).architecture.blueprint;
  const prefersReducedMotion = useReducedMotion();

  const headingId = useId();
  const descriptionId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const viewerContainerRef = useRef<HTMLDivElement | null>(null);
  const objectRef = useRef<HTMLObjectElement | null>(null);

  // Local diagram language starts from the website locale and syncs when the
  // user navigates to a different locale route, while manual switches stay local.
  const [selectedLang, setSelectedLang] = useState<AppLang>(siteLang);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [reloadNonce, setReloadNonce] = useState(0);
  const [zoomPercent, setZoomPercent] = useState<number>(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);

  useEffect(() => {
    setSelectedLang(siteLang);
  }, [siteLang]);

  useEffect(() => {
    setCanFullscreen(
      typeof document !== 'undefined' && Boolean(document.fullscreenEnabled)
    );

    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === viewerContainerRef.current);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const activeDiagram = DIAGRAM_MAP[selectedLang] ?? DIAGRAM_MAP.en;
  const isOverridingSiteLang = selectedLang !== siteLang;

  const svgUrl = useMemo(() => {
    const basePath = getDeploymentBasePath();
    return `${basePath}/assets/architecture/${activeDiagram.fileName}`;
  }, [activeDiagram.fileName]);

  // Reset loading state whenever the active diagram changes or user retries.
  useEffect(() => {
    setLoadState('loading');
  }, [svgUrl, reloadNonce]);

  // Guard against cached <object> SVG documents finishing load before onLoad attaches.
  useEffect(() => {
    const obj = objectRef.current;
    if (!obj || loadState !== 'loading') return;

    const timer = window.setInterval(() => {
      try {
        const doc = obj.contentDocument;
        if (doc && doc.documentElement && doc.documentElement.tagName.toLowerCase() === 'svg') {
          setLoadState('loaded');
        }
      } catch {
        // Ignore cross-origin access errors; rely on standard onLoad/onError events.
      }
    }, 150);

    return () => window.clearInterval(timer);
  }, [svgUrl, reloadNonce, loadState]);

  const handleSelectLanguage = useCallback(
    (nextLang: AppLang) => {
      if (nextLang === selectedLang) return;
      setSelectedLang(nextLang);
    },
    [selectedLang]
  );

  const handleTabKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      const count = ARCHITECTURE_DIAGRAMS.length;
      let targetIndex: number | null = null;

      if (event.key === 'ArrowRight') {
        targetIndex = isRtl ? (index - 1 + count) % count : (index + 1) % count;
      } else if (event.key === 'ArrowLeft') {
        targetIndex = isRtl ? (index + 1) % count : (index - 1 + count) % count;
      } else if (event.key === 'Home') {
        targetIndex = 0;
      } else if (event.key === 'End') {
        targetIndex = count - 1;
      }

      if (targetIndex !== null) {
        event.preventDefault();
        const nextDiagram = ARCHITECTURE_DIAGRAMS[targetIndex];
        handleSelectLanguage(nextDiagram.lang);
        tabRefs.current[targetIndex]?.focus();
      }
    },
    [handleSelectLanguage, isRtl]
  );

  const handleZoomOut = useCallback(() => {
    setZoomPercent((current) => {
      const idx = ZOOM_STEPS.indexOf(current as (typeof ZOOM_STEPS)[number]);
      return idx > 0 ? ZOOM_STEPS[idx - 1] : ZOOM_STEPS[0];
    });
  }, []);

  const handleZoomIn = useCallback(() => {
    setZoomPercent((current) => {
      const idx = ZOOM_STEPS.indexOf(current as (typeof ZOOM_STEPS)[number]);
      return idx !== -1 && idx < ZOOM_STEPS.length - 1
        ? ZOOM_STEPS[idx + 1]
        : ZOOM_STEPS[ZOOM_STEPS.length - 1];
    });
  }, []);

  const handleResetZoom = useCallback(() => {
    setZoomPercent(100);
  }, []);

  const handleRetry = useCallback(() => {
    setLoadState('loading');
    setReloadNonce((n) => n + 1);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    const el = viewerContainerRef.current;
    if (!el || !canFullscreen) return;
    try {
      if (document.fullscreenElement === el) {
        await document.exitFullscreen();
      } else {
        await el.requestFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by browser policy or embedded iframe permissions.
    }
  }, [canFullscreen]);

  const isMinZoom = zoomPercent <= ZOOM_STEPS[0];
  const isMaxZoom = zoomPercent >= ZOOM_STEPS[ZOOM_STEPS.length - 1];

  return (
    <section
      ref={viewerContainerRef}
      aria-labelledby={headingId}
      className={`rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)] overflow-hidden transition-colors ${
        isFullscreen ? 'flex flex-col h-screen rounded-none border-0 bg-[var(--background)]' : ''
      }`}
    >
      {/* Top Toolbar: Heading + Always-visible 4-language segmented switcher */}
      <div className="p-4 sm:p-5 border-b border-[var(--border)] bg-[var(--surface-elevated)] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="min-w-0">
            <h2
              id={headingId}
              className="text-lg sm:text-xl font-semibold text-[var(--text-primary)] tracking-tight"
            >
              {t.heading}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
              {t.subheading}
            </p>
          </div>

          {/* 4-Language Segmented Switcher (Always Visible, No Dropdown) */}
          <div className="flex flex-col items-start lg:items-end gap-1.5 shrink-0">
            <div className="flex items-center gap-2 text-[11px] font-medium text-[var(--text-muted)]">
              <Languages className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" aria-hidden="true" />
              <span>{t.switcherLabel}</span>
            </div>

            <div
              role="tablist"
              aria-label={t.switcherLabel}
              className="grid grid-cols-2 sm:inline-flex items-stretch gap-1 p-1 rounded-xl border border-[var(--border)] bg-[var(--background-secondary)] w-full sm:w-auto"
            >
              {ARCHITECTURE_DIAGRAMS.map((diagram, index) => {
                const isSelected = diagram.lang === selectedLang;
                return (
                  <button
                    key={diagram.lang}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    dir={diagram.dir}
                    lang={diagram.htmlLang}
                    aria-selected={isSelected}
                    aria-controls={`${headingId}-panel`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => handleSelectLanguage(diagram.lang)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`relative min-h-[44px] px-3.5 sm:px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--background-secondary)] ${
                      isSelected
                        ? 'text-[var(--primary-contrast)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="architecture-blueprint-active-tab"
                        aria-hidden="true"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 rounded-lg bg-[var(--primary)] shadow-sm"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
                      <span>{diagram.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Utility Row: Independent-language note + Zoom / Open SVG / Fullscreen */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border)]/70">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="font-mono text-[11px] font-medium text-[var(--accent)] tabular-nums" dir="ltr">
                3200×2040
              </span>
              <span aria-hidden="true">·</span>
              <span>{t.syncHint}</span>
            </span>

            {isOverridingSiteLang && (
              <button
                type="button"
                onClick={() => setSelectedLang(siteLang)}
                className="inline-flex items-center gap-1 min-h-[32px] px-2.5 rounded-md text-xs font-medium text-[var(--primary)] hover:bg-[var(--primary-surface)] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{t.resetToSiteLang}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="toolbar" aria-label="Diagram zoom and display controls">
            <div className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={isMinZoom}
                aria-label={t.zoomOut}
                title={t.zoomOut}
                className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleResetZoom}
                aria-label={t.fitToWidth}
                title={t.fitToWidth}
                dir="ltr"
                className="min-w-[54px] min-h-[40px] px-2 border-x border-[var(--border)] text-xs font-mono font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition-colors tabular-nums cursor-pointer"
              >
                {zoomPercent}%
              </button>

              <button
                type="button"
                onClick={handleZoomIn}
                disabled={isMaxZoom}
                aria-label={t.zoomIn}
                title={t.zoomIn}
                className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {canFullscreen && (
              <button
                type="button"
                onClick={handleToggleFullscreen}
                aria-label={isFullscreen ? t.exitFullscreen : t.enterFullscreen}
                title={isFullscreen ? t.exitFullscreen : t.enterFullscreen}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] min-w-[40px] px-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Maximize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">
                  {isFullscreen ? t.exitFullscreen : t.enterFullscreen}
                </span>
              </button>
            )}

            <a
              href={svgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs font-medium text-[var(--primary)] hover:border-[var(--primary)] hover:bg-[var(--primary-surface)] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.openFull}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Interactive SVG Document Viewport (Strictly LTR so RTL page styles never mirror SVG) */}
      <div
        id={`${headingId}-panel`}
        role="tabpanel"
        aria-label={activeDiagram.accessibleTitle}
        aria-describedby={descriptionId}
        dir="ltr"
        className={`relative w-full overflow-auto bg-[#0b152a] ${
          isFullscreen ? 'flex-1 min-h-0' : 'max-h-[82vh]'
        }`}
      >
        <p id={descriptionId} className="sr-only">
          {activeDiagram.accessibleDescription}
        </p>

        {/* Scrollable zoom stage — scales layout width rather than CSS transform for crisp vectors & native hit-testing */}
        <div
          className="relative mx-auto transition-[width] duration-200 ease-out"
          style={{ width: `${zoomPercent}%`, minWidth: '100%' }}
        >
          <div className="relative w-full aspect-[3200/2040]">
            <object
              key={`${activeDiagram.lang}-${reloadNonce}`}
              ref={objectRef}
              type="image/svg+xml"
              data={svgUrl}
              aria-label={activeDiagram.accessibleTitle}
              title={activeDiagram.accessibleTitle}
              onLoad={() => setLoadState('loaded')}
              onError={() => setLoadState('error')}
              className={`block w-full h-full border-0 transition-opacity duration-200 ${
                loadState === 'loaded' ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="flex flex-col items-center justify-center h-full p-6 text-center text-[#eef3fb] bg-[#0b152a]">
                <p className="text-sm font-medium mb-3">{t.errorBody}</p>
                <a
                  href={svgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2ec4b6] text-[#08121f] text-sm font-semibold"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>{t.openFull}</span>
                </a>
              </div>
            </object>

            {/* Loading overlay */}
            {loadState === 'loading' && (
              <div
                role="status"
                aria-live="polite"
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0b152a] text-[#eef3fb] px-4 text-center"
              >
                <div className="pk-loader-bar" aria-hidden="true" />
                <span className="text-xs sm:text-sm text-[#b9c8e0]">{t.loading}</span>
              </div>
            )}

            {/* Error fallback overlay */}
            {loadState === 'error' && (
              <div
                role="alert"
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0b152a] text-[#eef3fb] px-6 text-center"
              >
                <AlertCircle className="w-8 h-8 text-[#f2a93b]" aria-hidden="true" />
                <div className="max-w-md space-y-1.5">
                  <h3 className="text-base font-semibold">{t.errorTitle}</h3>
                  <p className="text-xs sm:text-sm text-[#b9c8e0] leading-relaxed">{t.errorBody}</p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-[var(--primary)] text-[var(--primary-contrast)] text-sm font-semibold cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" aria-hidden="true" />
                    <span>{t.retry}</span>
                  </button>
                  <a
                    href={svgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-[#324a73] text-[#eef3fb] text-sm font-medium hover:bg-white/10 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>{t.openFull}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Interaction Hint Footer */}
      <div className="px-4 sm:px-5 py-3 border-t border-[var(--border)] bg-[var(--surface-elevated)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[var(--text-muted)]">
        <p className="leading-relaxed">{t.interactionHint}</p>
        <span
          dir="ltr"
          className="font-mono text-[11px] text-[var(--text-secondary)] shrink-0 tabular-nums"
        >
          {activeDiagram.fileName}
        </span>
      </div>
    </section>
  );
}
