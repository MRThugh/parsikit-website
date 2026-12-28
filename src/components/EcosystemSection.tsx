import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Github, BookOpen, Scale, GitPullRequest, ShieldCheck, History } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { REPO_METADATA } from '../data/repoMetadata';
import { RELEASES_DATA } from '../data/changelogData';
import { CodeBlock } from './CodeBlock';

type DemoId = 'calendar_extraction' | 'quickstart' | 'forms' | 'invoice' | 'datetime';

export function EcosystemSection() {
  const { lang, navigateToDoc, setRoute, isRtl } = useApp();
  const [activeDemo, setActiveDemo] = useState<DemoId>('calendar_extraction');

  const demos: Record<DemoId, { label: string; file: string; code: string }> = {
    calendar_extraction: {
      label:
        lang === 'fa'
          ? 'تقویم و استخراج'
          : lang === 'prs-af'
          ? 'تقویم و استخراج'
          : lang === 'tg'
          ? 'Тақвим ва истихроҷ'
          : 'Calendar & Extract',
      file: 'examples/calendar_and_extraction_demo.py',
      code: `from parsikit import CalendarEngine, extract_iranian_data

for code in CalendarEngine.supported_countries():
    engine = CalendarEngine(code)
    year = 1404 if code in ("IR", "AF") else 2025
    holidays = engine.get_holidays(year)
    print(f"[{code}] calendar={engine.calendar_system.name}, locale={engine.locale}, holidays({year})={len(holidays)}")

ir = CalendarEngine("IR")
print("Nowruz 1404 (IR):", ir.format_date(1404, 1, 1, pattern="DD MMMM YYYY"))
print("Workdays in Farvardin 1404:", ir.count_workdays((1404, 1, 1), (1404, 1, 31)))

sample = "شماره تماس: ۰۹۱۲۳۴۵۶۷۸۹ | شبا: IR062960000000100324200001 | کد پستی: ۱۱۳۶۵-۱۳۳۷۵"
for match in extract_iranian_data(sample, mask=True):
    print(f"- {match.type}: normalized={match.normalized_value}, masked={match.masked_value}, span=({match.start}, {match.end})")`,
    },
    quickstart: {
      label: lang === 'fa' ? 'شروع سریع' : lang === 'prs-af' ? 'آغاز سریع' : lang === 'tg' ? 'Оғози зуд' : 'Quickstart',
      file: 'examples/quickstart_demo.py',
      code: `import parsikit

dirty_text = "ي كافيه كتاب ها رو برداري و بري"
clean_text = parsikit.standardize_persian(dirty_text)

nc = parsikit.NationalCode("7730123452")
print(f"{nc.formatted} | Valid: {nc.is_valid} | Masked: {nc.masked}")

price = 1500000
print(parsikit.format_currency(price, "toman", persian_digits=True))
print(parsikit.number_to_words(price))

jy, jm, jd = parsikit.gregorian_to_jalali(2026, 7, 6)
print(parsikit.format_jalali(jy, jm, jd), parsikit.get_jalali_month_name(jm))`,
    },
    forms: {
      label: lang === 'fa' ? 'اعتبارسنجی فرم' : lang === 'prs-af' ? 'اعتبارسنجی فرم' : lang === 'tg' ? 'Тасдиқи шакл' : 'Form Validation',
      file: 'examples/form_validation_demo.py',
      code: `import parsikit

try:
    nc = parsikit.NationalCode("0010123458")
    mob = parsikit.MobileNumber("+989123456789")
    card = parsikit.BankCard("6037991122334455")

    safe_log = {
        "national_code": nc.masked,
        "mobile": mob.masked,
        "operator": mob.operator,
        "card": card.masked,
    }
    print(safe_log)
except parsikit.InvalidNationalCodeError as err:
    # Exception messages are sanitized to avoid leaking raw PII
    print("Invalid national code:", err)`,
    },
    invoice: {
      label: lang === 'fa' ? 'فاکتور و مالیات' : lang === 'prs-af' ? 'فاکتور و مالیات' : lang === 'tg' ? 'Ҳисобнома ва андоз' : 'Invoice & VAT',
      file: 'examples/invoice_currency_demo.py',
      code: `import parsikit

base_amount_toman = 12500000
total_with_tax = parsikit.add_tax_and_toll(base_amount_toman, tax_rate=0.10)
tax_amount = total_with_tax - base_amount_toman
total_rial = parsikit.toman_to_rial(total_with_tax)

print(parsikit.format_currency(base_amount_toman, "toman", persian_digits=True))
print(parsikit.format_currency(tax_amount, "toman", persian_digits=True))
print(parsikit.format_currency(total_with_tax, "toman", persian_digits=True))
print(parsikit.format_currency_to_words(total_with_tax, "toman"))`,
    },
    datetime: {
      label: lang === 'fa' ? 'تاریخ و زمان نسبی' : lang === 'prs-af' ? 'تاریخ و زمان نسبی' : lang === 'tg' ? 'Сана ва вақт' : 'Jalali & Humanize',
      file: 'examples/datetime_humanize_demo.py',
      code: `import datetime
import parsikit

now = datetime.datetime.now()
print(parsikit.humanize_relative_time(now - datetime.timedelta(seconds=5), reference=now))
print(parsikit.humanize_relative_time(now - datetime.timedelta(minutes=15), reference=now))
print(parsikit.humanize_relative_time(now - datetime.timedelta(hours=4), reference=now))
print(parsikit.humanize_relative_time(now - datetime.timedelta(days=1), reference=now))

jy, jm, jd = parsikit.gregorian_to_jalali(now.year, now.month, now.day)
month_name = parsikit.get_jalali_month_name(jm)
print(f"{jd} {month_name} {jy} | leap={parsikit.is_jalali_leap(jy)}")`,
    },
  };

  const principles = [
    {
      title:
        lang === 'fa'
          ? 'پایتون خالص، صفر وابستگی خارجی'
          : lang === 'prs-af'
          ? 'پایتون خالص بدون وابستگی بیرونی'
          : lang === 'tg'
          ? 'Python-и холис бе вобастагии беруна'
          : 'Pure Python, zero runtime dependencies',
      desc:
        lang === 'fa'
          ? 'هسته اصلی فقط با کتابخانه استاندارد پایتون ۳.۱۰+ اجرا می‌شود تا نصب و استقرار روی سرورها و کانتینرها بدون پیچیدگی بماند.'
          : lang === 'prs-af'
          ? 'هسته کتابخانه صرف با کتابخانه معیاری پایتون ۳.۱۰+ اجرا می‌شود و نصب آسانی دارد.'
          : lang === 'tg'
          ? 'Қисми асосӣ танҳо бо китобхонаи стандартии Python 3.10+ кор мекунад.'
          : 'Core functionality runs solely on the Python 3.10+ standard library for predictable installs and minimal container footprints.',
    },
    {
      title:
        lang === 'fa'
          ? 'معماری ماژولار و قابل‌توسعه'
          : lang === 'prs-af'
          ? 'معماری ماژولار و قابل‌گسترش'
          : lang === 'tg'
          ? 'Меъмории модулӣ ва васеъшаванда'
          : 'Modular layered architecture',
      desc:
        lang === 'fa'
          ? 'جداسازی روشن میان لایه‌های کش و خطا، الگوریتم‌های دامنه، مدل‌های شیءگرا و ابزارهای توسعه.'
          : lang === 'prs-af'
          ? 'تفکیک شفاف میان زیرساخت کش، الگوریتم‌های دامنه، مدل‌های شیءگرا و ابزارهای انجنیر.'
          : lang === 'tg'
          ? 'Ҷудосозии равшан байни кеш, алгоритмҳо, моделҳои объектгаро ва абзорҳои таҳия.'
          : 'Clear boundaries separating caching and exceptions, domain algorithms, value-object models, and developer utilities.',
    },
    {
      title:
        lang === 'fa'
          ? 'امنیت پیش‌فرض در خطاها و لاگ‌ها'
          : lang === 'prs-af'
          ? 'امنیت پیش‌فرض در استثناها و لاگ‌ها'
          : lang === 'tg'
          ? 'Амният дар сабтҳо ва хатоҳо'
          : 'Privacy-conscious defaults',
      desc:
        lang === 'fa'
          ? 'پاکسازی پیام خطاهای کد ملی و کارت بانکی به همراه خاصیت .masked برای جلوگیری از نشت PII در ردیابی‌ها.'
          : lang === 'prs-af'
          ? 'تصفیه پیام خطاها و استفاده از خاصیت .masked برای جلوگیری از افشای داده‌های حساس.'
          : lang === 'tg'
          ? 'Тозакунии паёми хатоҳо ва истифодаи .masked барои ҳифзи маълумоти ҳассос.'
          : 'Sanitized exception messages for national codes and cards, paired with .masked properties to limit accidental PII leaks.',
    },
  ];

  // Strictly real, documented integrations only (no fabricated logos or partnerships)
  const ecosystem = [
    {
      name: 'Python 3.10 – 3.13',
      detail:
        lang === 'fa'
          ? 'پشتیبانی و آزمایش CI روی چهار نسخه فعال پایتون'
          : lang === 'prs-af'
          ? 'سازگاری کامل با پایتون ۳.۱۰ تا ۳.۱۳'
          : lang === 'tg'
          ? 'Мутобиқат бо Python 3.10 то 3.13'
          : 'Tested across Python 3.10, 3.11, 3.12, and 3.13',
      slug: 'installation',
    },
    {
      name: 'FastAPI & Pydantic v2',
      detail:
        lang === 'fa'
          ? 'اعتبارسنجی ورودی و اسکیما با مدل‌های parsikit.models'
          : lang === 'prs-af'
          ? 'ادغام مستقیم با اسکیماهای Pydantic v2 در FastAPI'
          : lang === 'tg'
          ? 'Ҳамгироӣ бо схемаҳои Pydantic v2 дар FastAPI'
          : 'Domain model validation hooks compatible with Pydantic v2',
      slug: 'guides/web_backends',
    },
    {
      name: 'Django',
      detail:
        lang === 'fa'
          ? 'پاکسازی فیلدها و اعتبارسنجی فرم‌های وب در جنگو'
          : lang === 'prs-af'
          ? 'تصفیه و بررسی صحت فرم‌های وب در جنگو'
          : lang === 'tg'
          ? 'Тозакунӣ ва тасдиқи шаклҳои веб дар Django'
          : 'Clean integration with Django form and serializer validators',
      slug: 'guides/web_backends',
    },
    {
      name: 'Tkinter & CustomTkinter',
      detail:
        lang === 'fa'
          ? 'شکل‌دهی حروف فارسی و ابزارهای تایپ زنده در رابط گرافیکی'
          : lang === 'prs-af'
          ? 'بازچینی حروف فارسی در رابط‌های گرافیکی دسکتاپ'
          : lang === 'tg'
          ? 'Шаклсозии ҳарфҳо дар барномаҳои графикии мизи корӣ'
          : 'Cursive reshaping and live typing helpers for desktop GUIs',
      slug: 'guides/gui_integration',
    },
  ];

  const current = demos[activeDemo];

  return (
    <>
      {/* Verified Code Demonstrations */}
      <section className="py-20 md:py-24 border-b border-[var(--border)] bg-[var(--background-secondary)]/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <div>
                <div className="text-xs font-mono text-[var(--primary)] font-medium mb-2">
                  {lang === 'fa' ? 'نمونه‌های واقعی مخزن' : lang === 'prs-af' ? 'نمونه‌های واقعی مخزن' : lang === 'tg' ? 'Намунаҳои воқеӣ' : 'Repository Examples'}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
                  {lang === 'fa'
                    ? 'مثال‌های قابل اجرا'
                    : lang === 'prs-af'
                    ? 'مثال‌های آماده اجرا'
                    : lang === 'tg'
                    ? 'Намунаҳои омодаи иҷро'
                    : 'Verified Python examples'}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {lang === 'fa'
                    ? 'برگرفته از پوشه examples در مخزن رسمی پارسی‌کیت.'
                    : lang === 'prs-af'
                    ? 'برگرفته از دایرکتوری examples در مخزن رسمی پارسی‌کیت.'
                    : lang === 'tg'
                    ? 'Аз ҷузвдони examples дар анбори расмии ParsiKit.'
                    : 'Adapted directly from the canonical examples directory in the ParsiKit repository.'}
                </p>
              </div>

              <div className="flex flex-col border border-[var(--border)] rounded-xl overflow-hidden bg-[var(--surface)]" role="tablist">
                {(Object.keys(demos) as DemoId[]).map((id) => {
                  const isActive = activeDemo === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveDemo(id)}
                      className={`px-4 py-3 text-start flex items-center justify-between gap-2 text-sm border-b last:border-b-0 border-[var(--border)] transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[var(--primary-surface)] text-[var(--primary)] font-semibold'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                      }`}
                    >
                      <span>{demos[id].label}</span>
                      <span className="font-mono text-[11px] opacity-70 truncate max-w-[160px]" dir="ltr">
                        {demos[id].file.replace('examples/', '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-8 min-w-0">
              <CodeBlock
                title={current.file}
                language="python"
                code={current.code}
                showLineNumbers
              />
            </div>
          </div>
        </div>
      </section>

      {/* Architecture & Philosophy + Ecosystem + Open Source */}
      <section className="py-20 md:py-24 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Architecture Principles */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <div className="text-xs font-mono text-[var(--primary)] font-medium mb-2">
                  {lang === 'fa' ? 'معماری و فلسفه طراحی' : lang === 'prs-af' ? 'معماری و فلسفه طراحی' : lang === 'tg' ? 'Меъморӣ ва фалсафа' : 'Architecture & Philosophy'}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                  {lang === 'fa'
                    ? 'ساده در استفاده، دقیق در جزئیات'
                    : lang === 'prs-af'
                    ? 'ساده در کاربری، دقیق در جزئیات'
                    : lang === 'tg'
                    ? 'Сода дар истифода, дақиқ дар ҷузъиёт'
                    : 'Engineered for clarity and reliability'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setRoute('architecture')}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[var(--primary)] hover:underline cursor-pointer shrink-0"
              >
                <span>
                  {lang === 'fa'
                    ? 'بررسی کامل معماری'
                    : lang === 'prs-af'
                    ? 'مشاهده جزئیات معماری'
                    : lang === 'tg'
                    ? 'Тафсилоти меъморӣ'
                    : 'Explore architecture'}
                </span>
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[var(--border)]">
              {principles.map((p, idx) => (
                <div key={idx} className="space-y-2.5">
                  <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">{p.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Ecosystem & Integrations */}
          <div>
            <div className="max-w-2xl mb-8">
              <div className="text-xs font-mono text-[var(--primary)] font-medium mb-2">
                {lang === 'fa' ? 'اکوسیستم و سازگاری' : lang === 'prs-af' ? 'اکوسیستم و سازگاری' : lang === 'tg' ? 'Мутобиқат ва интегратсия' : 'Ecosystem & Integrations'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                {lang === 'fa'
                  ? 'هماهنگ با ابزارهای رایج پایتون'
                  : lang === 'prs-af'
                  ? 'هماهنگ با ابزارهای معمول پایتون'
                  : lang === 'tg'
                  ? 'Мутобиқ бо абзорҳои маъмули Python'
                  : 'Fits cleanly into your Python stack'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ecosystem.map((eco) => (
                <button
                  key={eco.name}
                  type="button"
                  onClick={() => navigateToDoc(eco.slug)}
                  className="text-start p-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)] transition-colors flex flex-col justify-between gap-4 cursor-pointer"
                >
                  <div>
                    <h3 className="font-mono text-sm font-semibold text-[var(--text-primary)] mb-1.5" dir="ltr">
                      {eco.name}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {eco.detail}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)]">
                    {lang === 'fa' ? 'راهنما' : lang === 'prs-af' ? 'رهنمود' : lang === 'tg' ? 'Роҳнамо' : 'Guide'}
                    {isRtl ? <ArrowLeft className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Latest Release Highlight (dynamically driven by RELEASES_DATA[0] & REPO_METADATA) */}
          {RELEASES_DATA[0] && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-mono text-[var(--success)] font-medium tabular-nums">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'fa' || lang === 'prs-af'
                      ? `آخرین انتشار · v${REPO_METADATA.version}`
                      : lang === 'tg'
                      ? `Нашри охирин · v${REPO_METADATA.version}`
                      : `Latest Release · v${REPO_METADATA.version}`}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {lang === 'fa'
                    ? `بروزرسانی‌های امنیتی، مستندات و رابط گرافیکی در v${RELEASES_DATA[0].version}`
                    : lang === 'prs-af'
                    ? `تغییرات امنیتی، مستندات و ابزارهای GUI در v${RELEASES_DATA[0].version}`
                    : lang === 'tg'
                    ? `Навсозиҳои амниятӣ, ҳуҷҷатҳо ва GUI дар v${RELEASES_DATA[0].version}`
                    : `Hardening, documentation & runtime updates in v${RELEASES_DATA[0].version}`}
                </h2>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-mono text-[var(--text-secondary)] tabular-nums">
                  {(RELEASES_DATA[0].security?.length || 0) > 0 && (
                    <span>
                      {RELEASES_DATA[0].security?.length}{' '}
                      {lang === 'fa' || lang === 'prs-af' ? 'مورد امنیتی' : lang === 'tg' ? 'амният' : 'security'}
                    </span>
                  )}
                  {(RELEASES_DATA[0].changed?.length || 0) > 0 && (
                    <span>
                      {RELEASES_DATA[0].changed.length}{' '}
                      {lang === 'fa' || lang === 'prs-af' ? 'بهبود فنی' : lang === 'tg' ? 'тағйирот' : 'changes'}
                    </span>
                  )}
                  {(RELEASES_DATA[0].packaging?.length || 0) > 0 && (
                    <span>
                      {RELEASES_DATA[0].packaging?.length}{' '}
                      {lang === 'fa' || lang === 'prs-af' ? 'تست و بنچمارک' : lang === 'tg' ? 'санҷиш' : 'testing'}
                    </span>
                  )}
                  {(RELEASES_DATA[0].documentation?.length || 0) > 0 && (
                    <span>
                      {RELEASES_DATA[0].documentation?.length}{' '}
                      {lang === 'fa' || lang === 'prs-af' ? 'مستندات' : lang === 'tg' ? 'ҳуҷҷат' : 'docs'}
                    </span>
                  )}
                  <span>
                    {REPO_METADATA.totalDocs}{' '}
                    {lang === 'fa' || lang === 'prs-af' ? 'صفحه مستند' : lang === 'tg' ? 'саҳифа' : 'total doc pages'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setRoute('changelog')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-[var(--primary-contrast)] text-sm font-medium transition-colors cursor-pointer"
                >
                  <History className="w-4 h-4" />
                  <span>
                    {lang === 'fa' || lang === 'prs-af'
                      ? 'مشاهده تاریخچه تغییرات'
                      : lang === 'tg'
                      ? 'Тағйирот'
                      : 'View Changelog'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateToDoc(`development/RELEASE_AUDIT_${RELEASES_DATA[0].version}`)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--primary)] text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  <span>
                    {lang === 'fa' || lang === 'prs-af'
                      ? 'گزارش ممیزی انتشار'
                      : lang === 'tg'
                      ? 'Гузориши аудит'
                      : 'Release Audit'}
                  </span>
                  {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {/* Open Source & Community */}
          <div className="pt-10 border-t border-[var(--border)] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                {lang === 'fa'
                  ? 'متن‌باز تحت مجوز MIT'
                  : lang === 'prs-af'
                  ? 'متن‌باز تحت جوازنامه MIT'
                  : lang === 'tg'
                  ? 'Кушодаасос бо иҷозатномаи MIT'
                  : 'Open source under the MIT license'}
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {lang === 'fa'
                  ? 'توسعه‌یافته و نگهداری‌شده توسط علی کامرانی (MRThugh). برای گزارش باگ، ارسال Pull Request یا بررسی نقشه راه به مخزن رسمی GitHub مراجعه کنید.'
                  : lang === 'prs-af'
                  ? 'توسعه‌یافته توسط علی کامرانی (MRThugh). برای گزارش مشکل یا همکاری در توسعه به مخزن رسمی GitHub مراجعه نمایید.'
                  : lang === 'tg'
                  ? 'Таҳияшуда аз ҷониби Алӣ Комронӣ (MRThugh). Барои гузориши хатогӣ ё ҳамкорӣ ба анбори расмии GitHub муроҷиат кунед.'
                  : 'Created and maintained by Ali Kamrani (MRThugh). Browse the source, report issues, or contribute via pull requests on GitHub.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={REPO_METADATA.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] text-sm font-medium text-[var(--text-primary)] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>Repository</span>
              </a>
              <button
                type="button"
                onClick={() => navigateToDoc('development/contributing')}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <GitPullRequest className="w-4 h-4" />
                <span>{lang === 'fa' ? 'مشارکت' : lang === 'prs-af' ? 'همکاری' : lang === 'tg' ? 'Ҳамкорӣ' : 'Contributing'}</span>
              </button>
              <a
                href="https://opensource.org/licenses/MIT"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] text-sm font-medium text-[var(--text-primary)] transition-colors"
              >
                <Scale className="w-4 h-4" />
                <span>MIT License</span>
              </a>
              <button
                type="button"
                onClick={() => navigateToDoc('index')}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{lang === 'fa' ? 'مستندات' : lang === 'prs-af' ? 'اسناد' : lang === 'tg' ? 'Ҳуҷҷатҳо' : 'Docs'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
