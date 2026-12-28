import React from 'react';
import { useApp } from '../context/AppContext';

/**
 * Renders the EXACT original `public/assets/parsi-kit.svg` file unmodified.
 *
 * Uses a sandboxed iframe with `sandbox="allow-scripts"` (and NO `allow-same-origin`)
 * so the SVG executes its original embedded JavaScript animation & pointer interactions
 * (3D tilt, layer drag + spring return, eye tracking/blinking, calligraphy sweep,
 * click sparks/shockwave, double-click & wheel spin, keyboard Enter/Space, and
 * prefers-reduced-motion) inside an isolated opaque-origin context without altering
 * a single byte of the original artwork.
 */
export function InteractiveBrandMark() {
  const { lang } = useApp();

  const svgSrc = `${import.meta.env.BASE_URL}assets/parsi-kit.svg`;

  const accessibleTitle =
    lang === 'fa' || lang === 'prs-af'
      ? 'پارسی‌کیت — لوگوی تعاملی پایتون با خوشنویسی فارسی'
      : lang === 'tg'
      ? 'ParsiKit — нишони интерактивии Python бо хаттотии форсӣ'
      : 'ParsiKit — Persian Python identity';

  const hintText =
    lang === 'fa' || lang === 'prs-af'
      ? 'بخش‌ها را بکشید · کلیک برای افکت · دوبار کلیک یا اسکرول برای چرخش'
      : lang === 'tg'
      ? 'Қисмҳоро кашед · пахш барои эффект · дупахш ё чарх барои гардиш'
      : 'Drag layers · click for burst · double-click or scroll to spin';

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className="relative w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[500px] aspect-square flex items-center justify-center">
        <iframe
          src={svgSrc}
          title={accessibleTitle}
          aria-label={accessibleTitle}
          sandbox="allow-scripts"
          referrerPolicy="no-referrer"
          loading="eager"
          className="w-full h-full border-0 bg-transparent block overflow-hidden"
        />
      </div>

      <p className="mt-2 text-[11px] text-[var(--text-muted)] text-center max-w-xs leading-relaxed">
        {hintText}
      </p>
    </div>
  );
}
