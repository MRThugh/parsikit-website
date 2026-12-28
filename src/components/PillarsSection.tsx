import React from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { REPO_METADATA } from '../data/repoMetadata';

interface FeatureItem {
  num: string;
  module: string;
  title: string;
  desc: string;
  docSlug: string;
  span?: string;
}

export function PillarsSection() {
  const { lang, navigateToDoc, isRtl } = useApp();

  const features: FeatureItem[] = [
    {
      num: '01',
      module: 'parsikit.text',
      title:
        lang === 'fa'
          ? 'پردازش متن و نیم‌فاصله استاندارد'
          : lang === 'prs-af'
          ? 'معیارسازی متن و نیم‌فاصله‌ها'
          : lang === 'tg'
          ? 'Коркарди матн ва нимафосилаҳо'
          : 'Text Standardization & ZWNJ',
      desc:
        lang === 'fa'
          ? 'اصلاح حروف عربی به فارسی، تنظیم دقیق نیم‌فاصله (ZWNJ)، حفاظت از URL و ایمیل در clean_text، حذف اعراب، اصلاح چیدمان کیبورد و مرتب‌سازی الفبای فارسی.'
          : lang === 'prs-af'
          ? 'تبدیل کاراکترهای عربی به فارسی دری، تنظیم نیم‌فاصله، محافظت از URL و ایمیل، حذف اعراب، اصلاح کیبورد و مرتب‌سازی معیاری حروف.'
          : lang === 'tg'
          ? 'Мутобиқсозии ҳарфҳо, танзими нимафосилаҳо (ZWNJ), ҳифзи URL ва почтаи электронӣ, нест кардани аломатҳои ҳиҷоӣ ва ҷудосозии алифбоӣ.'
          : 'Arabic-to-Persian glyph normalization, ZWNJ placement, URL/email protection in clean_text, diacritics stripping, keyboard layout recovery, and Persian collation.',
      docSlug: 'api/text',
      span: 'lg:col-span-2',
    },
    {
      num: '02',
      module: 'parsikit.validators',
      title:
        lang === 'fa'
          ? 'اعتبارسنجی شناسه‌ها و کدهای ملی'
          : lang === 'prs-af'
          ? 'تثبیت اعتبار شناسه‌ها و چک‌سام‌ها'
          : lang === 'tg'
          ? 'Тасдиқи шиносаҳо ва чексамҳо'
          : 'Validation & Checksums',
      desc:
        lang === 'fa'
          ? 'کد ملی (پیمانه ۱۱)، شماره کارت (الگوریتم Luhn و تشخیص بانک)، شبا (ISO 7064)، موبایل، تلفن ثابت، کد پستی (۵-۵)، شناسه حقوقی، قبض و پلاک خودرو.'
          : lang === 'prs-af'
          ? 'بررسی کد ملی، کارت بانکی (Luhn)، شبا (ISO 7064)، شماره موبایل، تلفن ثابت، کد پستی، شناسه شرکتی و تشخیص خودکار نوع داده.'
          : lang === 'tg'
          ? 'Тафтиши рақами миллӣ, корти бонкӣ (Luhn), Sheba (ISO 7064), телефон, рамзи почта ва муайянсозии худкори навъи дода.'
          : 'Offline verification for National Code (Mod 11), bank cards (Luhn + BIN), Sheba IBAN (ISO 7064), mobile/landline, postal code (5-5), corporate ID, bills, and plates.',
      docSlug: 'api/validators',
    },
    {
      num: '03',
      module: 'parsikit.number · parsikit.currency',
      title:
        lang === 'fa'
          ? 'اعداد، حروف و محاسبات مالی'
          : lang === 'prs-af'
          ? 'اعداد، حروف و محاسبات پولی'
          : lang === 'tg'
          ? 'Ададҳо, калимаҳо ва ҳисоби молӣ'
          : 'Numbers & Currency',
      desc:
        lang === 'fa'
          ? 'تبدیل ارقام فارسی/عربی/انگلیسی، تبدیل عدد به حروف تا سپتیلیون، پارس حروف به عدد، تبدیل ریال و تومان، مالیات بر ارزش افزوده و اقساط وام.'
          : lang === 'prs-af'
          ? 'تبدیل ارقام، نگارش اعداد به حروف و برعکس، تبدیل ریال و تومان، مالیات بر ارزش افزوده و محاسبه اقساط.'
          : lang === 'tg'
          ? 'Табдили рақамҳо, навиштани ададҳо бо калимаҳо, табдили реал ва туман, ҳисоби андоз ва қарз.'
          : 'Script digit conversion, number-to-words and words-to-number parsing, Rial/Toman helpers, formatted currency, VAT calculation, and loan installments.',
      docSlug: 'api/number_and_currency',
    },
    {
      num: '04',
      module: 'parsikit.datetime',
      title:
        lang === 'fa'
          ? 'تقویم شمسی و زمان نسبی'
          : lang === 'prs-af'
          ? 'تقویم هجری شمسی و زمان نسبی'
          : lang === 'tg'
          ? 'Тақвими шамсӣ ва вақти нисбӣ'
          : 'Jalali Calendar & Relative Time',
      desc:
        lang === 'fa'
          ? 'تبدیل دوطرفه میلادی و جلالی، تشخیص سال کبیسه نجومی، نام ماه‌های فارسی، قالب‌بندی تاریخ و نمایش انسانی زمان نسبی با ارقام فارسی.'
          : lang === 'prs-af'
          ? 'تبدیل دوطرفه میلادی و هجری شمسی، تشخیص دقیق سال کبیسه نجومی، نام ماه‌ها و زمان نسبی.'
          : lang === 'tg'
          ? 'Табдили дутарафаи мелодӣ ва шамсӣ, муайянсозии соли кабиса, номи моҳҳо ва вақти нисбӣ.'
          : 'Bidirectional Gregorian–Jalali conversion, astronomical leap year detection, Persian month names, custom formatting, and humanized relative time.',
      docSlug: 'api/datetime',
    },
    {
      num: '05',
      module: 'parsikit.models · parsikit.exceptions',
      title:
        lang === 'fa'
          ? 'مدل‌های شیءگرا و Pydantic v2'
          : lang === 'prs-af'
          ? 'مدل‌های شیءگرا و Pydantic v2'
          : lang === 'tg'
          ? 'Моделҳои объектгаро ва Pydantic v2'
          : 'Domain Models & Exceptions',
      desc:
        lang === 'fa'
          ? 'اشیای مقدار مانند NationalCode، BankCard، MobileNumber و Sheba با اعتبارسنجی فوری، خاصیت .masked و خطاهای پاکسازی‌شده بدون نشت داده حساس.'
          : lang === 'prs-af'
          ? 'کلاس‌های داده‌ای همراه با خاصیت .masked و استثناهای اختصاصی بدون افشای داده‌های حساس.'
          : lang === 'tg'
          ? 'Объектҳои маълумотӣ бо хосияти .masked ва силсилаи хатоҳои бехатари бидуни ифшои додаҳо.'
          : 'Value objects (NationalCode, BankCard, MobileNumber, Sheba, VehiclePlate, FixedLine, PersianText) with .masked views and sanitized exceptions.',
      docSlug: 'api/models',
    },
    {
      num: '06',
      module: 'parsikit.text (masking & extraction)',
      title:
        lang === 'fa'
          ? 'ماسک‌کردن PII و استخراج الگوها'
          : lang === 'prs-af'
          ? 'مخفی‌سازی داده‌های حساس و استخراج'
          : lang === 'tg'
          ? 'Ниқоббандии PII ва истихроҷи додаҳо'
          : 'PII Masking & Extraction',
      desc:
        lang === 'fa'
          ? 'ایمن‌سازی لاگ‌ها با mask_card، mask_mobile، mask_national_code و mask_email؛ استخراج خودکار شماره موبایل و کد ملی از متن خام.'
          : lang === 'prs-af'
          ? 'مخفی‌سازی امن شماره کارت، موبایل، کد ملی و ایمیل برای ثبت لاگ‌ها و استخراج داده‌ها از متن.'
          : lang === 'tg'
          ? 'Пинҳонсозии рақами корт, телефон, рақами миллӣ ва почта барои сабти бехатар ва истихроҷ аз матн.'
          : 'Safe masking helpers for cards, mobiles, national codes, and emails, plus extract_mobiles and extract_national_codes from unstructured text.',
      docSlug: 'guides/forms_and_security',
    },
    {
      num: '07',
      module: 'parsikit.dev · parsikit.gui · parsikit.reshaper',
      title:
        lang === 'fa'
          ? 'ابزارهای توسعه، GUI و شکل‌دهی حروف'
          : lang === 'prs-af'
          ? 'ابزارهای توسعه، GUI و شکل‌دهی خط'
          : lang === 'tg'
          ? 'Абзорҳои таҳия, GUI ва шаклсозии ҳарфҳо'
          : 'Dev Diagnostics, GUI & Reshaper',
      desc:
        lang === 'fa'
          ? 'محاسبه پهنای بصری متن با در نظر گرفتن ZWNJ در ترمینال، قالب‌بندی pformat، اتصال به Tkinter/CustomTkinter و بازچینی حروف فارسی برای محیط‌های گرافیکی.'
          : lang === 'prs-af'
          ? 'محاسبه پهنای بصری متن در ترمینال، ابزارهای عیب‌یابی، اتصال به GUI و شکل‌دهی پیوسته حروف فارسی.'
          : lang === 'tg'
          ? 'Ҳисоби паҳнои визуалӣ дар терминал, ташхиси матн, пайвастшавӣ бо GUI ва шаклсозии ҳарфҳои пайваст.'
          : 'Visual-width terminal alignment, inspect_text diagnostics, Tkinter/CustomTkinter integration, and cursive Persian reshaping with BiDi ordering.',
      docSlug: 'api/dev_and_gui',
    },
    {
      num: '08',
      module: 'parsikit.cache · parsikit.config',
      title:
        lang === 'fa'
          ? 'کش چندنخی و پیکربندی سراسری'
          : lang === 'prs-af'
          ? 'کش چندنخی و تنظیمات سراسری'
          : lang === 'tg'
          ? 'Кеши бисёрриштагӣ ва танзимот'
          : 'Thread-Safe Cache & Config',
      desc:
        lang === 'fa'
          ? 'کش داخلی سازگار با چندنخی برای تبدیل‌های پرتکرار عدد به حروف و تنظیمات سراسری برای نرخ مالیات، ارز پیش‌فرض و فعال‌سازی کش.'
          : lang === 'prs-af'
          ? 'کش داخلی چندنخی برای عملیات تکراری و تنظیمات مرکزی نرخ مالیات و واحد پولی.'
          : lang === 'tg'
          ? 'Кеши дохилии бисёрриштагӣ барои амалиётҳои такрорӣ ва танзимоти умумӣ.'
          : 'Internal thread-safe LRU-like cache for repeated number-to-words conversions and central configuration for VAT rate, currency, and caching.',
      docSlug: 'api/cache',
    },
  ];

  const sectionKicker =
    lang === 'fa'
      ? `قابلیت‌های مستندشده در نسخه ${REPO_METADATA.version}`
      : lang === 'prs-af'
      ? `قابلیت‌های مستند در نسخه ${REPO_METADATA.version}`
      : lang === 'tg'
      ? `Имкониятҳои ҳуҷҷатгузоришуда (${REPO_METADATA.version})`
      : `Core Capabilities · v${REPO_METADATA.version}`;

  const sectionHeading =
    lang === 'fa'
      ? 'زیرساخت ماژولار برای پردازش و اعتبارسنجی داده‌های فارسی'
      : lang === 'prs-af'
      ? 'زیرساخت ماژولار برای پردازش و تثبیت اعتبار داده‌ها'
      : lang === 'tg'
      ? 'Зерсохти модулӣ барои коркард ва тасдиқи додаҳо'
      : 'Modular building blocks for Persian data';

  const sectionSub =
    lang === 'fa'
      ? 'هر ماژول با تکیه بر کتابخانه استاندارد پایتون طراحی شده و مستقیماً به مستندات مرجع متصل است.'
      : lang === 'prs-af'
      ? 'هر ماژول با استفاده از کتابخانه معیاری پایتون طراحی گردیده و به مستندات رسمی پیوند دارد.'
      : lang === 'tg'
      ? 'Ҳар модул дар заминаи китобхонаи стандартии Python сохта шуда, ба ҳуҷҷатҳои расмӣ пайваст аст.'
      : 'Every module builds on the Python standard library and links directly to its reference documentation.';

  const readDocsLabel =
    lang === 'fa'
      ? 'مطالعه مستندات'
      : lang === 'prs-af'
      ? 'مطالعه اسناد'
      : lang === 'tg'
      ? 'Мутолиаи ҳуҷҷат'
      : 'Read docs';

  return (
    <section className="py-20 md:py-24 border-b border-[var(--border)] bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-mono text-[var(--primary)] font-medium mb-2 tabular-nums">
            {sectionKicker}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            {sectionHeading}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {sectionSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border)] border border-[var(--border)] rounded-xl overflow-hidden">
          {features.map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() => navigateToDoc(item.docSlug)}
              className={`group text-start flex flex-col justify-between p-6 sm:p-7 bg-[var(--surface)] hover:bg-[var(--surface-elevated)] transition-colors cursor-pointer ${item.span || ''}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono mb-4">
                  <span className="text-[var(--text-muted)] tabular-nums">{item.num}</span>
                  <span className="text-[var(--primary)] truncate" dir="ltr">
                    {item.module}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-semibold text-[var(--text-primary)] mb-2.5 group-hover:text-[var(--primary)] transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--primary)]">
                <span>{readDocsLabel}</span>
                {isRtl ? (
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
