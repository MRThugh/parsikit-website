import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Type,
  Coins,
  ShieldCheck,
  Calendar,
  EyeOff,
  ScanSearch,
  Blocks,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { REPO_METADATA } from '../data/repoMetadata';
import { CodeBlock } from './CodeBlock';

type ExplorerId =
  | 'text'
  | 'numbers'
  | 'validation'
  | 'calendar'
  | 'masking'
  | 'extraction'
  | 'integrations';

interface ExplorerItem {
  id: ExplorerId;
  icon: React.ComponentType<{ className?: string }>;
  module: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
  docSlug: string;
  file: string;
  code: string;
}

export function FeatureExplorer() {
  const { lang, navigateToDoc, isRtl } = useApp();
  const [activeId, setActiveId] = useState<ExplorerId>('calendar');

  const items: ExplorerItem[] = [
    {
      id: 'text',
      icon: Type,
      module: 'parsikit.text',
      label: lang === 'fa' || lang === 'prs-af' ? 'پردازش متن' : lang === 'tg' ? 'Коркарди матн' : 'Text Processing',
      title:
        lang === 'fa'
          ? 'نرمال‌سازی متن و مدیریت دقیق نیم‌فاصله'
          : lang === 'prs-af'
          ? 'معیارسازی متن دری و نیم‌فاصله‌ها'
          : lang === 'tg'
          ? 'Мутобиқсозии матн ва нимафосилаҳо'
          : 'Persian Text Normalization & ZWNJ',
      description:
        lang === 'fa'
          ? 'اصلاح حروف عربی، تنظیم هوشمند نیم‌فاصله بدون آسیب به URL و ایمیل، حذف اعراب، اصلاح کیبورد و تولید اسلاگ.'
          : lang === 'prs-af'
          ? 'تبدیل حروف عربی به دری، تنظیم نیم‌فاصله با حفاظت از URL و ایمیل، حذف اعراب و اصلاح چیدمان کیبورد.'
          : lang === 'tg'
          ? 'Ислоҳи ҳарфҳо, танзими нимафосила бо ҳифзи URL ва почта, нест кардани аломатҳо ва ислоҳи клавиатура.'
          : 'Normalize Arabic Yeh/Kaf, insert ZWNJ safely around URLs and emails, strip diacritics, recover keyboard layouts, and generate SEO slugs.',
      highlights: [
        'standardize_persian',
        'clean_text',
        'smart_persian_spacing',
        'correct_keyboard_layout',
        'strip_diacritics',
        'slugify',
      ],
      docSlug: 'api/text',
      file: 'text_demo.py',
      code: `import parsikit

text = "ي كافيه كتاب ها را از https://example.com برداري"
print(parsikit.clean_text(text))
print(parsikit.correct_keyboard_layout("sghl"))  # 'سلام'
print(parsikit.strip_diacritics("سَلَامٌ"))`,
    },
    {
      id: 'numbers',
      icon: Coins,
      module: 'parsikit.number · parsikit.currency',
      label: lang === 'fa' || lang === 'prs-af' ? 'اعداد و ارز' : lang === 'tg' ? 'Ададҳо ва пул' : 'Numbers & Currency',
      title:
        lang === 'fa'
          ? 'تبدیل ارقام، حروف و محاسبات مالی'
          : lang === 'prs-af'
          ? 'تبدیل ارقام، حروف و محاسبات پولی'
          : lang === 'tg'
          ? 'Табдили рақамҳо ва ҳисобҳои молӣ'
          : 'Numbers, Words & Currency Math',
      description:
        lang === 'fa'
          ? 'تبدیل ارقام فارسی/عربی/انگلیسی، نگارش عدد به حروف و برعکس، تبدیل ریال و تومان، مالیات بر ارزش افزوده و اقساط.'
          : lang === 'prs-af'
          ? 'تبدیل ارقام میان سه رسم‌الخط، نوشتن عدد به حروف، تبدیل ریال و تومان و محاسبه مالیات.'
          : lang === 'tg'
          ? 'Табдили рақамҳо, навиштани ададҳо бо калимаҳо, табдили реал ва туман ва ҳисоби андоз.'
          : 'Convert Latin/Persian/Arabic digits, format written words in both directions, switch Rial/Toman, and compute VAT breakdowns.',
      highlights: [
        'normalize_digits',
        'number_to_words',
        'words_to_number',
        'rial_to_toman',
        'format_currency',
        'add_tax_and_toll',
      ],
      docSlug: 'api/number_and_currency',
      file: 'currency_demo.py',
      code: `import parsikit

amount = parsikit.rial_to_toman(125000000)
print(parsikit.format_currency(amount, "toman", persian_digits=True))
print(parsikit.number_to_words(amount))
print(parsikit.add_tax_and_toll(amount, tax_rate=0.10, breakdown=True))`,
    },
    {
      id: 'validation',
      icon: ShieldCheck,
      module: 'parsikit.validators',
      label: lang === 'fa' || lang === 'prs-af' ? 'اعتبارسنجی' : lang === 'tg' ? 'Тасдиқи дода' : 'Data Validation',
      title:
        lang === 'fa'
          ? 'بررسی آفلاین چک‌سام و شناسه‌های ملی'
          : lang === 'prs-af'
          ? 'بررسی آفلاین چک‌سام و شناسه‌ها'
          : lang === 'tg'
          ? 'Санҷиши офлайни чексамҳо'
          : 'Offline Checksum & Identity Validation',
      description:
        lang === 'fa'
          ? 'اعتبارسنجی کد ملی، کارت بانکی (Luhn و BIN)، شبا (ISO 7064)، موبایل، تلفن ثابت، کد پستی (۵-۵)، شناسه حقوقی، قبض و پلاک.'
          : lang === 'prs-af'
          ? 'بررسی ساختار کد ملی، کارت بانکی، شبا، موبایل، تلفن ثابت، کد پستی و پلاک خودرو بدون نیاز به شبکه.'
          : lang === 'tg'
          ? 'Тафтиши рақами миллӣ, корти бонкӣ, Sheba, телефон, рамзи почта ва рақами мошин.'
          : 'Zero-network mathematical validation for national codes, bank cards, Sheba IBANs, phones, postal codes, corporate IDs, bills, and plates.',
      highlights: [
        'is_valid_national_code',
        'is_valid_card_number',
        'is_valid_sheba',
        'is_valid_postal_code',
        'is_valid_corporate_id',
        'is_valid_bill_and_payment',
      ],
      docSlug: 'api/validators',
      file: 'validators_demo.py',
      code: `import parsikit

print(parsikit.is_valid_national_code("0010123458"))  # True
print(parsikit.is_valid_card_number("6037991122334455"))  # True
print(parsikit.detect_bank_from_card("6037991122334455"))
print(parsikit.is_valid_sheba("IR062960000000100324200001"))  # True`,
    },
    {
      id: 'calendar',
      icon: Calendar,
      module: 'parsikit.calendar',
      label: lang === 'fa' || lang === 'prs-af' ? 'تقویم چندکشوری' : lang === 'tg' ? 'Тақвими минтақавӣ' : 'Multi-Country Calendar',
      title:
        lang === 'fa'
          ? 'موتور تقویم ایران، افغانستان و تاجیکستان'
          : lang === 'prs-af'
          ? 'موتور تقویم ایران، افغانستان و تاجیکستان'
          : lang === 'tg'
          ? 'Муҳаррики тақвими Эрон, Афғонистон ва Тоҷикистон'
          : 'Modular IR, AF & TJ Calendar Engine',
      description:
        lang === 'fa'
          ? 'پشتیبانی از پروفایل‌های IR (خورشیدی تهران)، AF (حالت‌های استاندارد، نجومی کابل و ۳۳ ساله) و TJ (میلادی مدنی با تفکیک تعطیلات رسمی) در ۵ زبان.'
          : lang === 'prs-af'
          ? 'پشتیبانی از ایران، افغانستان (به شمول حالت نجومی کابل و زبان‌های دری و پشتو) و تاجیکستان همراه با قوانین تعطیلات رسمی.'
          : lang === 'tg'
          ? 'Дастгирии Эрон, Афғонистон ва Тоҷикистон бо рӯзҳои корӣ ва идҳои расмӣ дар 5 забон.'
          : 'Separates astronomical math, country profiles (IR, AF, TJ), official yearly overrides, O(1) indexed holiday lookup, and 5-locale formatting.',
      highlights: [
        'CalendarEngine("IR")',
        'CalendarEngine("AF", afghan_mode="kabul_astronomical")',
        'CalendarEngine("TJ")',
        'count_workdays',
        'get_holidays',
        'get_month_grid',
      ],
      docSlug: 'api/calendar',
      file: 'calendar_demo.py',
      code: `from parsikit.calendar import CalendarEngine

ir = CalendarEngine("IR")
af = CalendarEngine("AF", locale="ps-AF", afghan_mode="kabul_astronomical")
tj = CalendarEngine("TJ")

print(ir.format_date(1404, 1, 1, pattern="DD MMMM YYYY"))
print(ir.count_workdays((1404, 1, 1), (1404, 1, 31)))
print(len(tj.get_holidays(2025)))`,
    },
    {
      id: 'masking',
      icon: EyeOff,
      module: 'parsikit.text (hardened v3.3.4)',
      label: lang === 'fa' || lang === 'prs-af' ? 'ماسک‌کردن PII' : lang === 'tg' ? 'Ниқоббандии PII' : 'PII Masking',
      title:
        lang === 'fa'
          ? 'امن‌سازی لاگ‌ها و رد کاراکترهای کنترلی'
          : lang === 'prs-af'
          ? 'مخفی‌سازی امن اطلاعات حساس در لاگ‌ها'
          : lang === 'tg'
          ? 'Пинҳонсозии бехатари додаҳои ҳассос'
          : 'Hardened Redaction & Structural Email Checks',
      description:
        lang === 'fa'
          ? 'در نسخه ۳.۳.۴، ورودی‌های نامعتبر یا کوتاه به صورت کامل ماسک می‌شوند، کاراکترهای کنترلی/نامرئی رد می‌شوند و دامنه ایمیل با IDNA بررسی ساختاری می‌شود.'
          : lang === 'prs-af'
          ? 'در نسخه ۳.۳.۴ ورودی‌های ناقص به صورت کامل ماسک می‌شوند و کاراکترهای کنترلی یونیکد پیش از پردازش رد می‌گردند.'
          : lang === 'tg'
          ? 'Дар нусхаи 3.3.4 вуруди нодуруст пурра ниқоб мешавад ва рамзҳои идоракунии Unicode рад карда мешаванд.'
          : 'Full-masks short or invalid inputs, rejects Unicode Cc/Cf/Cs control characters before trimming, and validates IDNA email domains structurally.',
      highlights: [
        'mask_card',
        'mask_mobile',
        'mask_national_code',
        'mask_email',
        'InvalidNationalCodeError',
        'IDNA checks',
      ],
      docSlug: 'guides/forms_and_security',
      file: 'masking_demo.py',
      code: `import parsikit

print(parsikit.mask_mobile("09123456789"))   # '0912***6789'
print(parsikit.mask_mobile("0912345678"))    # '**********' (invalid -> full-masked)
print(parsikit.mask_card("6037991122334455"))
print(parsikit.mask_national_code("0010123458"))`,
    },
    {
      id: 'extraction',
      icon: ScanSearch,
      module: 'parsikit.extraction',
      label: lang === 'fa' || lang === 'prs-af' ? 'استخراج الگوها' : lang === 'tg' ? 'Истихроҷи додаҳо' : 'Extraction',
      title:
        lang === 'fa'
          ? 'استخراج ۹ نوع داده ایرانی از متن خام'
          : lang === 'prs-af'
          ? 'استخراج ۹ نوع شناسه از متون غیرساختاریافته'
          : lang === 'tg'
          ? 'Истихроҷи 9 навъи шиноса аз матни озод'
          : 'Universal Iranian Data Extractor',
      description:
        lang === 'fa'
          ? 'شناسایی موبایل، تلفن ثابت، کد ملی، شناسه حقوقی، کارت بانکی، شبا، کد پستی، پلاک و قبض با افست دقیق start/end، حذف هم‌پوشانی و ماسک اختیاری.'
          : lang === 'prs-af'
          ? 'استخراج ۹ نوع داده ساختاری از متن با موقعیت دقیق، حذف هم‌پوشانی و گزینه ماسک‌کردن امن.'
          : lang === 'tg'
          ? 'Ҷустуҷӯи 9 навъи дода бо мавқеи дақиқи start/end, нест кардани такрор ва ниқоббандӣ.'
          : 'Scan Persian, Arabic-digit, and Latin text for 9 entity types with exact character offsets, overlap suppression, deduplication, and zero auto-logging.',
      highlights: [
        'extract_iranian_data',
        'ExtractedMatch',
        'mask=True',
        'types=[...]',
        'deduplicate=True',
        'zero logging',
      ],
      docSlug: 'api/extraction',
      file: 'extraction_demo.py',
      code: `from parsikit.extraction import extract_iranian_data

text = "تماس: ۰۹۱۲۳۴۵۶۷۸۹ | شبا: IR062960000000100324200001 | پستی: ۱۱۳۶۵-۱۳۳۷۵"
matches = extract_iranian_data(text, mask=True)
for m in matches:
    print(m.type, m.normalized_value, m.masked_value, (m.start, m.end))`,
    },
    {
      id: 'integrations',
      icon: Blocks,
      module: 'parsikit.models · parsikit.gui · parsikit.dev',
      label: lang === 'fa' || lang === 'prs-af' ? 'یکپارچه‌سازی' : lang === 'tg' ? 'Интегратсия' : 'Integrations',
      title:
        lang === 'fa'
          ? 'Pydantic v2، FastAPI، Django و رابط‌های گرافیکی'
          : lang === 'prs-af'
          ? 'Pydantic v2، FastAPI، Django و ابزارهای GUI'
          : lang === 'tg'
          ? 'Pydantic v2, FastAPI, Django ва GUI'
          : 'Web Backends, Pydantic v2 & Desktop GUIs',
      description:
        lang === 'fa'
          ? 'مدل‌های شیءگرا با اعتبارسنجی خودکار برای Pydantic v2 و جنگو، به‌همراه ابزارهای تایپ زنده و ترجمه مکان‌نمای UTF-16 در Qt و Tkinter.'
          : lang === 'prs-af'
          ? 'هماهنگی کامل با Pydantic v2، جنگو و ابزارهای گرافیکی Tkinter، CustomTkinter و Qt.'
          : lang === 'tg'
          ? 'Ҳамгироӣ бо Pydantic v2, Django ва абзорҳои графикии Tkinter, CustomTkinter ва Qt.'
          : 'Rich value objects for FastAPI/Pydantic v2 and Django forms, plus live Persian input binding with UTF-16 cursor translation for Qt and Tkinter.',
      highlights: [
        'NationalCode',
        'BankCard',
        'MobileNumber',
        'Sheba',
        'bind_persian_input',
        'PersianFormatter',
      ],
      docSlug: 'guides/web_backends',
      file: 'models_demo.py',
      code: `from parsikit.models import NationalCode, MobileNumber, BankCard

nc = NationalCode("0010123458")
mob = MobileNumber("+989123456789")
card = BankCard("6037991122334455")
print(nc.formatted, mob.operator, card.masked)`,
    },
  ];

  const current = items.find((i) => i.id === activeId) || items[0];

  const readDocsText =
    lang === 'fa'
      ? 'مطالعه مستندات این ماژول'
      : lang === 'prs-af'
      ? 'مطالعه رهنمود این ماژول'
      : lang === 'tg'
      ? 'Мутолиаи ҳуҷҷати модул'
      : 'Read module documentation';

  return (
    <section className="py-20 md:py-24 border-b border-[var(--border)] bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-mono text-[var(--primary)] font-medium mb-2 tabular-nums">
            {lang === 'fa' || lang === 'prs-af'
              ? `کاوشگر قابلیت‌ها · نسخه ${REPO_METADATA.version}`
              : lang === 'tg'
              ? `Кашфи имкониятҳо · v${REPO_METADATA.version}`
              : `Feature Explorer · v${REPO_METADATA.version}`}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            {lang === 'fa'
              ? 'ابزارهای ماژولار برای هر لایه از داده‌های فارسی'
              : lang === 'prs-af'
              ? 'ماژول‌های دقیق برای هر لایه از داده‌های فارسی دری'
              : lang === 'tg'
              ? 'Модулҳои дақиқ барои коркарди додаҳои форсӣ ва тоҷикӣ'
              : 'Explore ParsiKit by capability'}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {lang === 'fa'
              ? 'هر زیرسیستم بر پایه کتابخانه استاندارد پایتون پیاده‌سازی شده و مستقیماً به مستندات رسمی متصل است.'
              : lang === 'prs-af'
              ? 'هر زیرسیستم بر اساس کتابخانه معیاری پایتون طراحی شده و به اسناد رسمی پیوند دارد.'
              : lang === 'tg'
              ? 'Ҳар зерсистема дар заминаи китобхонаи стандартии Python сохта шуда, ба ҳуҷҷатҳо пайваст аст.'
              : 'Every subsystem is built on the Python standard library and links straight to its reference page.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Selector Rail */}
          <div
            role="tablist"
            aria-label="ParsiKit subsystems"
            className="lg:col-span-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden divide-y divide-[var(--border)]"
          >
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={`relative w-full px-4 py-3.5 text-start flex items-center gap-3 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[var(--primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="featureExplorerActiveBg"
                      className="absolute inset-0 bg-[var(--primary-surface)] pointer-events-none"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                  <Icon className={`relative z-10 w-4 h-4 shrink-0 ${isActive ? 'text-[var(--primary)]' : 'text-[var(--text-muted)]'}`} />
                  <div className="relative z-10 min-w-0 flex-1">
                    <div className={`text-sm truncate ${isActive ? 'font-semibold' : 'font-medium'}`}>
                      {item.label}
                    </div>
                    <div className="font-mono text-[11px] text-[var(--text-muted)] truncate" dir="ltr">
                      {item.module}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail Surface */}
          <div className="lg:col-span-8 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[var(--border)]">
                  <div className="space-y-2 max-w-2xl">
                    <span className="font-mono text-xs text-[var(--primary)] block" dir="ltr">
                      {current.module}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                      {current.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {current.description}
                    </p>
                  </div>
                </div>

                <CodeBlock title={current.file} language="python" code={current.code} />

                <div className="space-y-3">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    {lang === 'fa' || lang === 'prs-af'
                      ? 'توابع و کلاس‌های کلیدی'
                      : lang === 'tg'
                      ? 'Тавобеъ ва классҳои асосӣ'
                      : 'Key exports'}
                  </div>
                  <div className="flex flex-wrap gap-2" dir="ltr">
                    {current.highlights.map((sym) => (
                      <code
                        key={sym}
                        className="px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] text-xs font-mono text-[var(--text-primary)]"
                      >
                        {sym}
                      </code>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigateToDoc(current.docSlug)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[var(--primary)] hover:underline cursor-pointer"
                  >
                    <span>{readDocsText}</span>
                    {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
