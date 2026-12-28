/**
 * ParsiKit Official Website & Documentation Hub
 * Project Owner & Creator: Ali Kamrani (MRThugh)
 * Official Repo: https://github.com/MRThugh/ParsiKit
 */

import React, { Suspense, lazy } from 'react';
import { MotionConfig } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeatureExplorer } from './components/FeatureExplorer';
import { ArchitectureMap } from './components/ArchitectureMap';
import { EcosystemSection } from './components/EcosystemSection';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';
import { Accordion } from './components/ui/Accordion';
import { Button } from './components/ui/Button';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const InteractivePlayground = lazy(() =>
  import('./components/InteractivePlayground').then((m) => ({ default: m.InteractivePlayground }))
);
const DocumentationView = lazy(() =>
  import('./components/DocumentationView').then((m) => ({ default: m.DocumentationView }))
);
const ArchitectureView = lazy(() =>
  import('./components/ArchitectureView').then((m) => ({ default: m.ArchitectureView }))
);
const ChangelogView = lazy(() =>
  import('./components/ChangelogView').then((m) => ({ default: m.ChangelogView }))
);
const NotFoundView = lazy(() =>
  import('./components/NotFoundView').then((m) => ({ default: m.NotFoundView }))
);

function ViewLoader() {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 min-h-[45vh] text-[var(--text-muted)]"
      role="status"
      aria-label="Loading"
    >
      <div className="pk-loader-bar" aria-hidden="true" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

function MainContent() {
  const { route, lang, setRoute, navigateToDoc, isRtl, isSearchOpen } = useApp();

  const getFaqTitle = (idx: number) => {
    switch (idx) {
      case 0:
        return lang === 'fa'
          ? 'چرا به جای متدهای پیش‌فرض پایتون یا Regex از پارسی‌کیت استفاده کنیم؟'
          : lang === 'prs-af'
          ? 'چرا به جای میتودهای معمول پایتون یا رگولار اکسپریشن از پارسی‌کیت استفاده کنیم؟'
          : lang === 'tg'
          ? 'Чаро ба ҷои методҳои стандартии Python ё Regex аз ParsiKit истифода барем?'
          : 'Why use ParsiKit instead of standard Python string methods or regex?';
      case 1:
        return lang === 'fa'
          ? 'آیا پارسی‌کیت به وب‌سرویس ثبت احوال یا سیستم استعلام موجودی بانک‌ها متصل است؟'
          : lang === 'prs-af'
          ? 'آیا پارسی‌کیت به سیستم‌های آنلاین ادارات دولتی یا بانک‌ها وصل است؟'
          : lang === 'tg'
          ? 'Оё ParsiKit ба пойгоҳи додаҳои давлатӣ ё бонкӣ пайваст мешавад?'
          : 'Does ParsiKit verify identity with government civil registries or check bank balances?';
      case 2:
        return lang === 'fa'
          ? 'آیا پارسی‌کیت با FastAPI، Django و Pydantic نسخه ۲ سازگار است؟'
          : lang === 'prs-af'
          ? 'آیا پارسی‌کیت با فریم‌ورک‌های FastAPI، Django و Pydantic هماهنگ است؟'
          : lang === 'tg'
          ? 'Оё ParsiKit бо FastAPI, Django ва Pydantic v2 мутобиқ аст?'
          : 'Is ParsiKit compatible with FastAPI, Django, and Pydantic v2?';
      case 3:
        return lang === 'fa'
          ? 'پیش‌نیازها و وابستگی‌های سیستمی پارسی‌کیت چیست؟'
          : lang === 'prs-af'
          ? 'شرایط لازم و پیش‌نیازهای تخنیکی سیستم چیست؟'
          : lang === 'tg'
          ? 'Талаботи техникӣ ва вобастагиҳои ParsiKit кадоманд?'
          : 'What are the system requirements and dependencies?';
      default:
        return '';
    }
  };

  const getFaqContent = (idx: number) => {
    switch (idx) {
      case 0:
        return lang === 'fa'
          ? 'متدهای استاندارد پایتون در تشخیص نیم‌فاصله‌ها، اصلاح کاراکترهای عربی «ي» و «ك» در جستجوهای دیتابیس، محاسبات سال کبیسه نجومی خورشیدی و تراز بصری متن‌ها در ترمینال دچار خطا می‌شوند. پارسی‌کیت یک موتور جامع و خالص پایتونی بدون وابستگی جانبی برای رفع این چالش‌ها ارائه می‌دهد.'
          : lang === 'prs-af'
          ? 'میتودهای معمولی پایتون در تشخیص نیم‌فاصله‌های ZWNJ، اصلاح حروف عربی به حروف دری، و محاسبات دقیق سال‌های کبیسه تقویم هجری شمسی ناتوان هستند. پارسی‌کیت این نیازمندی‌ها را به صورت پایتون خالص حل می‌نماید.'
          : lang === 'tg'
          ? 'Методҳои стандартии Python дар шинохти нимафосилаҳо (ZWNJ), танзими ҳарфҳои арабӣ ва ҳисоботи нуҷумии соли кабисаи шамсӣ номувофиқ мебошанд. ParsiKit тамоми ин масъалаҳоро бо Python-и холис бе вобастагӣ ҳал мекунад.'
          : 'Standard regex and string methods fail on Zero-Width Non-Joiners (ZWNJ, \\u200C), miss Arabic Yeh/Kaf variants during database queries, cannot compute astronomical Solar Hijri leap years, and misalign visual string widths in CLI tables. ParsiKit solves these in pure Python with zero external dependencies.';
      case 1:
        return lang === 'fa'
          ? 'خیر. پارسی‌کیت الگوریتم‌های ریاضی چک‌سام (پیمانه ۱۱ کد ملی، الگوریتم لان کارت بانکی و استاندارد ISO 7064 شبا) را به صورت محلی و آفلاین بررسی می‌کند و به وب‌سرویس‌های آنلاین ثبت احوال یا بانک‌ها متصل نیست.'
          : lang === 'prs-af'
          ? 'نخیر. پارسی‌کیت صحت محاسباتی چک‌سام‌ها (الگوریتم پیمانه ۱۱ و الگوریتم لون) را به شکل کاملاً آفلاین و محلی بدون نیاز به اتصال شبکه بررسی می‌نماید.'
          : lang === 'tg'
          ? 'Не. ParsiKit алгоритмҳои риёзии чексам (Модуло 11, Лун ва стандарти ISO 7064)-ро ба таври офлайн ва бидуни ниёз ба пайвастшавии шабака санҷиш мекунад.'
          : 'No. ParsiKit validates structural format and mathematical checksums (Modulo 11 for national codes, Luhn for bank cards, ISO 7064 for Sheba IBANs) offline. It does not call civil registry or banking APIs.';
      case 2:
        return lang === 'fa'
          ? 'بله. مدل‌های شیءگرای parsikit.models برای اعتبارسنجی خودکار، نمایش‌های ماسک‌شده و ادغام در اسکیماهای Pydantic v2 و فرم‌های جنگو طراحی شده‌اند.'
          : lang === 'prs-af'
          ? 'بله. کلاس‌های داده‌ای موجود در parsikit.models قابلیت ادغام با اسکیماهای Pydantic v2 و فرم‌های جنگو را دارند.'
          : lang === 'tg'
          ? 'Бале. Моделҳои объектгаро дар parsikit.models бо схемаҳои Pydantic v2 ва шаклҳои Django мутобиқ карда шудаанд.'
          : 'Yes. Domain models in parsikit.models provide validator hooks and serialization patterns compatible with Pydantic v2 schemas, FastAPI endpoints, and Django forms.';
      case 3:
        return lang === 'fa'
          ? 'پارسی‌کیت به پایتون نسخه ۳.۱۰ یا بالاتر نیاز دارد و بدون وابستگی جانبی (Zero Dependencies) است. این ویژگی نصب و استقرار روی کانتینرهای داکر و محیط‌های محدود را ساده می‌کند.'
          : lang === 'prs-af'
          ? 'پارسی‌کیت به پایتون نسخه ۳.۱۰ یا بالاتر ضرورت دارد و به هیچ کتابخانه خارجی وابسته نمی‌باشد.'
          : lang === 'tg'
          ? 'ParsiKit ба Python 3.10+ ниёз дорад ва бе ҳеҷ гуна вобастагии беруна дар контейнерҳои Docker ва муҳити абрӣ кор мекунад.'
          : 'ParsiKit requires Python 3.10+ (tested on 3.10, 3.11, 3.12, and 3.13) and has zero external runtime dependencies.';
      default:
        return '';
    }
  };

  const faqItems = [0, 1, 2, 3].map((idx) => ({
    title: getFaqTitle(idx),
    content: getFaqContent(idx),
  }));

  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)] text-[var(--text-primary)]">
      <Header />
      <SearchModal />

      <main id="main-content" className="flex-1" inert={isSearchOpen || undefined}>
        {route === 'home' && (
          <>
            <Hero />
            <FeatureExplorer />

            {/* Interactive Module Architecture Map */}
            <section className="py-20 md:py-24 border-b border-[var(--border)] bg-[var(--background-secondary)]/45">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div className="max-w-2xl">
                    <div className="text-xs font-mono text-[var(--primary)] font-medium mb-2">
                      {lang === 'fa' || lang === 'prs-af'
                        ? 'نقشه ماژول‌ها'
                        : lang === 'tg'
                        ? 'Харитаи модулҳо'
                        : 'Module Architecture'}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                      {lang === 'fa'
                        ? '۱۴ ماژول مستقل با وابستگی شفاف'
                        : lang === 'prs-af'
                        ? '۱۴ ماژول مستقل با ساختار لایه‌ای شفاف'
                        : lang === 'tg'
                        ? '14 модули мустақил бо меъмории қабатӣ'
                        : '14 cohesive modules across four layers'}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRoute('architecture')}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[var(--primary)] hover:underline cursor-pointer shrink-0"
                  >
                    <span>
                      {lang === 'fa' || lang === 'prs-af'
                        ? 'جزئیات کامل معماری'
                        : lang === 'tg'
                        ? 'Тафсилоти меъморӣ'
                        : 'Full architecture guide'}
                    </span>
                    {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </button>
                </div>

                <ArchitectureMap />
              </div>
            </section>

            <EcosystemSection />

            <Suspense fallback={<ViewLoader />}>
              <InteractivePlayground />
            </Suspense>

            {/* Focused Quickstart CTA Band */}
            <section className="py-16 md:py-20 border-t border-[var(--border)] bg-[var(--background-secondary)]/45">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="rounded-2xl border border-[var(--cta-panel-border)] bg-[var(--cta-panel-bg)] text-[var(--cta-panel-text)] p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="max-w-2xl space-y-3">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                      {isRtl
                        ? 'شروع کار با پارسی‌کیت در چند دقیقه'
                        : lang === 'tg'
                        ? 'Оғози кор бо ParsiKit дар чанд дақиқа'
                        : 'Get started with ParsiKit in minutes'}
                    </h2>
                    <p className="text-sm sm:text-base text-[var(--cta-panel-muted)] leading-relaxed">
                      {isRtl
                        ? 'راهنمای نصب و شروع سریع را برای FastAPI، Django و اسکریپت‌های پردازش داده مطالعه کنید.'
                        : lang === 'tg'
                        ? 'Роҳнамои насб ва оғози зудро барои FastAPI, Django ва скриптҳои коркарди додаҳо хонед.'
                        : 'Follow the installation and quickstart guides for FastAPI, Django, and standalone Python data scripts.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <Button
                      variant="primary"
                      size="md"
                      onClick={() => navigateToDoc('quickstart')}
                      className="bg-[var(--cta-panel-accent)] hover:bg-[var(--cta-panel-accent-hover)] text-[var(--cta-panel-accent-contrast)] dark:bg-[var(--cta-panel-accent)] dark:text-[var(--cta-panel-accent-contrast)]"
                    >
                      {isRtl ? 'راهنمای شروع سریع' : lang === 'tg' ? 'Роҳнамои оғоз' : 'Read Quickstart'}
                    </Button>
                    <Button
                      variant="secondary"
                      size="md"
                      onClick={() => navigateToDoc('installation')}
                      className="bg-transparent hover:bg-white/10 text-[var(--cta-panel-text)] border-[var(--cta-panel-secondary-border)] hover:border-[var(--cta-panel-accent)]"
                    >
                      {isRtl ? 'راهنمای نصب' : lang === 'tg' ? 'Дастури насб' : 'Installation'}
                    </Button>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-10">
                <div className="text-xs font-mono text-[var(--primary)] font-medium mb-2">
                  {isRtl ? 'پرسش‌های متداول' : lang === 'tg' ? 'Саволҳои маъмул' : 'FAQ'}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                  {isRtl ? 'سوالات پرتکرار توسعه‌دهندگان' : lang === 'tg' ? 'Саволҳо ва посухҳои асосӣ' : 'Common questions'}
                </h2>
              </div>

              <Accordion items={faqItems} defaultOpenIndex={0} />
            </section>
          </>
        )}

        <Suspense fallback={<ViewLoader />}>
          {route === 'playground' && <InteractivePlayground />}
          {route === 'docs' && <DocumentationView />}
          {route === 'architecture' && <ArchitectureView />}
          {route === 'changelog' && <ChangelogView />}
          {route === 'not-found' && <NotFoundView />}
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <MainContent />
      </AppProvider>
    </MotionConfig>
  );
}
