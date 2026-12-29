import React from 'react';
import { Database, Zap, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CodeBlock } from './CodeBlock';
import { Button } from './ui/Button';
import { getTranslations } from '../i18n/translations';
import { REPO_METADATA } from '../data/repoMetadata';
import { ArchitectureMap } from './ArchitectureMap';
import { ArchitectureBlueprintViewer } from './ArchitectureBlueprintViewer';

export function ArchitectureView() {
  const { lang, navigateToDoc, isRtl } = useApp();
  const t = getTranslations(lang);
  const version = REPO_METADATA.version;

  const cacheSnippet = `import threading
from collections import OrderedDict
from typing import Any, Optional

class ThreadSafeLRUCache:
    """Thread-safe bounded in-memory cache for CPU-intensive transformations."""
    def __init__(self, maxsize: int = 1024):
        self._maxsize = maxsize
        self._cache: OrderedDict[str, Any] = OrderedDict()
        self._lock = threading.Lock()

    def get(self, key: str) -> Optional[Any]:
        with self._lock:
            if key not in self._cache:
                return None
            self._cache.move_to_end(key)
            return self._cache[key]

    def set(self, key: str, value: Any) -> None:
        with self._lock:
            if key in self._cache:
                self._cache.move_to_end(key)
            self._cache[key] = value
            if len(self._cache) > self._maxsize:
                self._cache.popitem(last=False)`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      {/* Header */}
      <div className="mb-10 max-w-4xl">
        <div className="text-xs font-mono font-semibold text-[var(--primary)] uppercase tracking-wider mb-2 tabular-nums">
          {t.architecture.principlesTitle} · v{version}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] tracking-tight mb-4">
          {t.architecture.title}
        </h1>
        <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
          {t.architecture.subtitle}
        </p>
      </div>

      {/* Primary Interactive Architecture SVG Blueprint (4 Languages) */}
      <div className="mb-16">
        <ArchitectureBlueprintViewer />
      </div>

      {/* Interactive Module Architecture Map */}
      <div className="mb-16 max-w-6xl">
        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
          {t.architecture.layersTitle}
        </h2>
        <ArchitectureMap />
      </div>

      {/* Deep-Dive Technical Sections */}
      <div className="space-y-6 max-w-6xl">
        {/* Pillar 1: Zero External Dependencies */}
        <section className="p-6 sm:p-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          <div className="flex items-start gap-3.5 mb-4">
            <Database className="w-5 h-5 text-[var(--primary)] shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                {isRtl
                  ? '۱. فلسفه صفر وابستگی (Zero Dependencies)'
                  : '1. Zero External Dependencies Philosophy'}
              </h3>
              <span className="text-xs text-[var(--text-muted)]">
                {isRtl
                  ? 'اجرا تنها با کتابخانه استاندارد پایتون (re, math, datetime, typing)'
                  : 'Powered strictly by the Python Standard Library'}
              </span>
            </div>
          </div>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {isRtl
              ? 'کتابخانه‌های متفرقه معمولاً با نیاز به نصب وابستگی‌های C/Rust یا کامپایلرهای خارجی، ساخت ایمیج‌های داکر را کند می‌کنند. پارسی‌کیت منطق پردازش یونیکد، تقویم جلالی و محاسبات را خالص در پایتون ۳.۱۰+ پیاده‌سازی کرده است.'
              : 'Many localization packages require native C extensions, binary wheels, or heavy regex engines that complicate lightweight container builds. ParsiKit guarantees instant cold starts and minimal footprint without external runtime dependencies.'}
          </p>
        </section>

        {/* Pillar 2: Thread-Safe Caching */}
        <section className="p-6 sm:p-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          <div className="flex items-start gap-3.5 mb-4">
            <Zap className="w-5 h-5 text-[var(--accent)] shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                {isRtl
                  ? '۲. سیستم کش چندنخی (Thread-Safe LRU Cache)'
                  : '2. Thread-Safe In-Memory LRU Cache'}
              </h3>
              <span className="text-xs text-[var(--text-muted)]">
                {isRtl
                  ? 'بهینه‌سازی محاسبات تکراری در سرورهای همزمان'
                  : 'Lower latency for repetitive transformations'}
              </span>
            </div>
          </div>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
            {isRtl
              ? 'برای سرویس‌هایی با ترافیک بالا (مانند درگاه‌های پرداخت، فاکتورهای بانکی و فرم‌های ثبت‌نام)، تبدیل مکرر ارقام به حروف و تقویم با قفل اختصاصی پایتون کش می‌شوند تا پردازش تکراری روی پردازنده تحمیل نشود.'
              : 'High-throughput services (such as payment gateways and accounting APIs) benefit from bounded atomic caching that reduces redundant date parsing and integer decomposition.'}
          </p>
          <div dir="ltr">
            <CodeBlock code={cacheSnippet} language="python" title="parsikit/cache.py" />
          </div>
        </section>

        {/* Pillar 3: Defensive Security & PII Protection */}
        <section className="p-6 sm:p-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          <div className="flex items-start gap-3.5 mb-4">
            <ShieldCheck className="w-5 h-5 text-[var(--success)] shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                {isRtl
                  ? '۳. امنیت دفاعی و حفاظت از داده‌های حساس (PII Protection)'
                  : '3. Defensive PII Security & Safe Exception Logging'}
              </h3>
              <span className="text-xs text-[var(--text-muted)]">
                {isRtl
                  ? 'عدم افشای کدهای ملی و شماره کارت‌ها در لاگ‌ها و ردیابی خطاها'
                  : 'Preventing raw credential exposure in stack traces'}
              </span>
            </div>
          </div>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {isRtl
              ? `در نسخه ${version}، علاوه بر پاکسازی پیام‌های خطای InvalidCardNumberError و InvalidNationalCodeError، توابع ماسک‌کردن ورودی‌های ناقص یا کوتاه را به صورت کامل ماسک می‌کنند، کاراکترهای کنترلی یونیکد (Cc/Cf/Cs) را رد می‌کنند و ایمیل‌ها را به صورت ساختاری با IDNA اعتبارسنجی می‌نمایند. زیرسیستم‌های parsikit.calendar و parsikit.extraction نیز با همین اصل بدون لاگ‌کردن خودکار PII طراحی شده‌اند.`
              : `In v${version}, exception sanitization is paired with full-mask fallbacks for short or malformed inputs, strict rejection of Unicode control/format characters (Cc/Cf/Cs), and structural IDNA email domain checks. Both parsikit.calendar and parsikit.extraction uphold the same zero-auto-logging privacy contract.`}
          </p>
        </section>
      </div>

      {/* Bottom CTA */}
      <div className="mt-14 text-center">
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigateToDoc('development/architecture')}
          className="inline-flex items-center gap-2"
        >
          <span>{t.architecture.viewInDocs}</span>
          {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
        </Button>
      </div>
    </div>
  );
}
