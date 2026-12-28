import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ModuleNode {
  id: string;
  name: string;
  layer: 1 | 2 | 3 | 4;
  docSlug: string;
  submodules?: string[];
  descEn: string;
  descFa: string;
  descTg: string;
  dependsOn: string[];
}

// Strictly mirrors real modules verified in MRThugh/ParsiKit v3.3.4
const REAL_MODULES: ModuleNode[] = [
  // Layer 4: Interfaces & Tooling
  {
    id: 'dev',
    name: 'parsikit.dev',
    layer: 4,
    docSlug: 'api/dev_and_gui',
    descEn: 'Visual-width terminal alignment (PersianFormatter), color detection, and inspect_text diagnostics.',
    descFa: 'تراز بصری متن‌ها در ترمینال، قالب‌بندی PersianFormatter و ابزار عیب‌یابی inspect_text.',
    descTg: 'Танзими паҳнои визуалӣ дар терминал, PersianFormatter ва ташхиси матн.',
    dependsOn: ['text', 'number'],
  },
  {
    id: 'gui',
    name: 'parsikit.gui',
    layer: 4,
    docSlug: 'guides/gui_integration',
    descEn: 'Live Persian input binding for Tkinter, CustomTkinter, and Qt with UTF-16 cursor translation.',
    descFa: 'اتصال ورودی زنده فارسی به Tkinter، CustomTkinter و Qt با حفظ مکان‌نمای UTF-16.',
    descTg: 'Пайвасти вуруди зиндаи форсӣ ба Tkinter, CustomTkinter ва Qt.',
    dependsOn: ['text', 'reshaper'],
  },
  {
    id: 'reshaper',
    name: 'parsikit.reshaper',
    layer: 4,
    docSlug: 'api/reshaper',
    descEn: 'Cursive Arabic/Persian glyph shaping and BiDi reordering for non-RTL rendering surfaces.',
    descFa: 'شکل‌دهی پیوسته حروف فارسی و مرتب‌سازی BiDi برای محیط‌های گرافیکی بدون پشتیبانی راست‌به‌چپ.',
    descTg: 'Шаклсозии ҳарфҳои пайваст ва тартибдиҳии BiDi барои муҳитҳои графикӣ.',
    dependsOn: ['text'],
  },
  // Layer 3: Domain Models & Universal Extraction
  {
    id: 'models',
    name: 'parsikit.models',
    layer: 3,
    docSlug: 'api/models',
    descEn: 'Value objects (PersianText, NationalCode, MobileNumber, FixedLine, BankCard, Sheba, VehiclePlate) with Pydantic v2 support.',
    descFa: 'مدل‌های شیءگرا با اعتبارسنجی فوری، خاصیت .masked و سازگاری با Pydantic v2.',
    descTg: 'Моделҳои объектгаро бо санҷиши худкор ва мутобиқат бо Pydantic v2.',
    dependsOn: ['validators', 'text', 'exceptions'],
  },
  {
    id: 'extraction',
    name: 'parsikit.extraction',
    layer: 3,
    docSlug: 'api/extraction',
    submodules: ['iranian.py', 'models.py', 'registry.py'],
    descEn: 'Extracts 9 Iranian entity types with start/end spans, overlap suppression, deduplication, and masking.',
    descFa: 'استخراج ۹ نوع شناسه ایرانی با افست دقیق start/end، حذف هم‌پوشانی و ماسک‌کردن امن.',
    descTg: 'Истихроҷи 9 навъи шиносаи эронӣ бо мавқеи дақиқи start/end ва ниқоббандӣ.',
    dependsOn: ['validators', 'text'],
  },
  // Layer 2: Domain Subsystems
  {
    id: 'text',
    name: 'parsikit.text',
    layer: 2,
    docSlug: 'api/text',
    descEn: 'Normalization, ZWNJ spacing, diacritics stripping, keyboard layout correction, slugify, and hardened PII masking.',
    descFa: 'نرمال‌سازی متن، نیم‌فاصله، حذف اعراب، اصلاح کیبورد، slugify و ماسک‌کردن مقاوم PII.',
    descTg: 'Мутобиқсозии матн, ZWNJ, ислоҳи клавиатура ва ниқоббандии PII.',
    dependsOn: ['config', 'exceptions'],
  },
  {
    id: 'validators',
    name: 'parsikit.validators',
    layer: 2,
    docSlug: 'api/validators',
    descEn: 'Modulo 11 national code, Luhn card/BIN, ISO 7064 Sheba, mobile/landline, postal code, corporate ID, plates, and bills.',
    descFa: 'کد ملی، کارت بانکی، شبا، موبایل، تلفن ثابت، کد پستی، شناسه حقوقی، پلاک و قبض.',
    descTg: 'Тафтиши рақами миллӣ, корти бонкӣ, Sheba, телефон, почта ва пардохтҳо.',
    dependsOn: ['number', 'text'],
  },
  {
    id: 'calendar',
    name: 'parsikit.calendar',
    layer: 2,
    docSlug: 'api/calendar',
    submodules: ['core.py', 'engine.py', 'systems/', 'profiles/', 'events/', 'datasets/', 'locales/'],
    descEn: 'Multi-country calendar engine (IR, AF, TJ), astronomical equinox math, holiday overrides, and 5-locale formatting.',
    descFa: 'موتور تقویم چندکشوری (ایران، افغانستان، تاجیکستان)، محاسبات نجومی و تعطیلات رسمی در ۵ زبان.',
    descTg: 'Муҳаррики тақвими IR, AF, TJ бо ҳисоботи нуҷумӣ ва идҳои расмӣ дар 5 забон.',
    dependsOn: ['cache', 'exceptions'],
  },
  {
    id: 'datetime',
    name: 'parsikit.datetime',
    layer: 2,
    docSlug: 'api/datetime',
    descEn: 'Classic bidirectional Jalali/Gregorian conversion, astronomical leap years, and humanized relative time.',
    descFa: 'تبدیل دوطرفه جلالی و میلادی، تشخیص سال کبیسه نجومی و زمان نسبی فارسی.',
    descTg: 'Табдили дутарафаи шамсӣ ва мелодӣ ва вақти нисбӣ.',
    dependsOn: ['number'],
  },
  {
    id: 'number',
    name: 'parsikit.number',
    layer: 2,
    docSlug: 'api/number_and_currency',
    descEn: 'Digit script conversion, number_to_words, and words_to_number parsing backed by caching.',
    descFa: 'تبدیل ارقام میان زبان‌ها، تبدیل عدد به حروف و پارس حروف به عدد با کش داخلی.',
    descTg: 'Табдили рақамҳо ва навиштани ададҳо бо калимаҳо.',
    dependsOn: ['cache', 'config'],
  },
  {
    id: 'currency',
    name: 'parsikit.currency',
    layer: 2,
    docSlug: 'api/number_and_currency',
    descEn: 'Rial/Toman conversions, localized formatting, VAT/toll breakdown, and loan installment math.',
    descFa: 'تبدیل ریال و تومان، قالب‌بندی ارز، مالیات بر ارزش افزوده و اقساط.',
    descTg: 'Табдили реал/туман, форматкунӣ, андоз ва ҳисоби қарз.',
    dependsOn: ['number', 'config'],
  },
  // Layer 1: Core Primitives
  {
    id: 'cache',
    name: 'parsikit.cache',
    layer: 1,
    docSlug: 'api/cache',
    descEn: 'Bounded thread-safe LRU-style in-memory cache used by calendar event indices and number words.',
    descFa: 'کش داخلی امن در محیط‌های چندنخی برای نمایه رویدادهای تقویم و تبدیل اعداد.',
    descTg: 'Кеши бисёрриштагӣ барои тақвим ва табдили ададҳо.',
    dependsOn: [],
  },
  {
    id: 'exceptions',
    name: 'parsikit.exceptions',
    layer: 1,
    docSlug: 'api/models',
    descEn: 'Dedicated domain exception hierarchy designed to avoid exposing raw sensitive PII.',
    descFa: 'سلسله‌مراتب خطاهای اختصاصی دامنه بدون افشای داده‌های حساس کاربر.',
    descTg: 'Силсилаи хатоҳои бехатари бидуни ифшои додаҳои ҳассос.',
    dependsOn: [],
  },
  {
    id: 'config',
    name: 'parsikit.config',
    layer: 1,
    docSlug: 'api/cache',
    descEn: 'Central runtime settings for caching, default currency, and tax rates.',
    descFa: 'تنظیمات مرکزی برای کش، واحد پول پیش‌فرض و نرخ مالیات.',
    descTg: 'Танзимоти марказӣ барои кеш, асъор ва андоз.',
    dependsOn: [],
  },
];

const LAYER_LABELS = {
  4: {
    en: 'Layer 4 · Developer Tools & GUI',
    fa: 'لایه ۴ · ابزارهای توسعه و رابط گرافیکی',
    tg: 'Қабати 4 · Абзорҳои таҳия ва GUI',
  },
  3: {
    en: 'Layer 3 · Domain Models & Extraction',
    fa: 'لایه ۳ · مدل‌های شیءگرا و استخراج داده',
    tg: 'Қабати 3 · Моделҳо ва истихроҷи дода',
  },
  2: {
    en: 'Layer 2 · Core Domain Algorithms',
    fa: 'لایه ۲ · الگوریتم‌های اصلی دامنه',
    tg: 'Қабати 2 · Алгоритмҳои асосӣ',
  },
  1: {
    en: 'Layer 1 · Standard-Library Primitives',
    fa: 'لایه ۱ · زیرساخت پایه (صفر وابستگی)',
    tg: 'Қабати 1 · Зерсохти аслӣ',
  },
} as const;

export function ArchitectureMap() {
  const { lang, navigateToDoc, isRtl } = useApp();
  const [selectedId, setSelectedId] = useState<string>('calendar');

  const selected = REAL_MODULES.find((m) => m.id === selectedId) || REAL_MODULES[0];
  const dependents = REAL_MODULES.filter((m) => m.dependsOn.includes(selected.id));

  const getDesc = (m: ModuleNode) =>
    lang === 'fa' || lang === 'prs-af' ? m.descFa : lang === 'tg' ? m.descTg : m.descEn;

  const getLayerLabel = (layer: 1 | 2 | 3 | 4) =>
    lang === 'fa' || lang === 'prs-af'
      ? LAYER_LABELS[layer].fa
      : lang === 'tg'
      ? LAYER_LABELS[layer].tg
      : LAYER_LABELS[layer].en;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Interactive Module Stack */}
      <div className="lg:col-span-8 rounded-xl border border-[var(--border)] bg-[var(--surface)] divide-y divide-[var(--border)] overflow-hidden">
        <div className="px-4 sm:px-5 py-3 bg-[var(--surface-elevated)]/70 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-[var(--text-muted)]">
          <span>
            {lang === 'fa' || lang === 'prs-af'
              ? 'روی هر ماژول کلیک کنید تا وابستگی‌های آن را ببینید'
              : lang === 'tg'
              ? 'Барои дидани вобастагиҳо модулро интихоб кунед'
              : 'Select a module to inspect layer dependencies'}
          </span>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-sm bg-[var(--accent)]" aria-hidden="true" />
              {lang === 'fa' || lang === 'prs-af' ? 'وابستگی' : lang === 'tg' ? 'Вобастагӣ' : 'Uses'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-sm bg-[var(--primary)]" aria-hidden="true" />
              {lang === 'fa' || lang === 'prs-af' ? 'مصرف‌کننده' : lang === 'tg' ? 'Истифодакунанда' : 'Used by'}
            </span>
          </div>
        </div>
        {([4, 3, 2, 1] as const).map((layer) => {
          const modules = REAL_MODULES.filter((m) => m.layer === layer);
          return (
            <div key={layer} className="p-4 sm:p-5 space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                {getLayerLabel(layer)}
              </div>
              <div className="flex flex-wrap gap-2" dir="ltr">
                {modules.map((mod) => {
                  const isSelected = mod.id === selectedId;
                  const isDependency = selected.dependsOn.includes(mod.id);
                  const isDependent = dependents.some((d) => d.id === mod.id);

                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setSelectedId(mod.id)}
                      aria-pressed={isSelected}
                      className={`px-3.5 py-2 min-h-[44px] min-w-[44px] rounded-lg font-mono text-xs border transition-[transform,color,background-color,border-color] duration-150 cursor-pointer hover:-translate-y-0.5 active:scale-[0.98] inline-flex items-center justify-center ${
                        isSelected
                          ? 'bg-[var(--primary)] text-[var(--primary-contrast)] border-[var(--primary)] font-semibold'
                          : isDependency
                          ? 'bg-[var(--accent-surface)] text-[var(--text-primary)] border-[var(--accent)]/60'
                          : isDependent
                          ? 'bg-[var(--primary-surface)] text-[var(--primary)] border-[var(--primary)]/45'
                          : 'bg-[var(--surface-elevated)] text-[var(--text-secondary)] border-[var(--border)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {mod.name}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Inspector Panel */}
      <div className="lg:col-span-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-5"
          >
            <div>
              <div className="text-[11px] font-mono text-[var(--text-muted)] mb-1">
                {getLayerLabel(selected.layer)}
              </div>
              <h3 className="font-mono text-lg font-bold text-[var(--primary)]" dir="ltr">
                {selected.name}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mt-2">
                {getDesc(selected)}
              </p>
            </div>

            {selected.submodules && (
              <div className="space-y-1.5 pt-4 border-t border-[var(--border)]">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  {lang === 'fa' || lang === 'prs-af' ? 'زیرماژول‌ها' : lang === 'tg' ? 'Зермодулҳо' : 'Internal structure'}
                </div>
                <div className="flex flex-wrap gap-1.5" dir="ltr">
                  {selected.submodules.map((sub) => (
                    <code
                      key={sub}
                      className="px-2 py-0.5 rounded bg-[var(--surface-elevated)] border border-[var(--border)] text-[11px] font-mono text-[var(--text-primary)]"
                    >
                      {sub}
                    </code>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-1.5 pt-4 border-t border-[var(--border)] text-xs">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                {lang === 'fa' || lang === 'prs-af' ? 'وابستگی داخلی' : lang === 'tg' ? 'Вобастагии дохилӣ' : 'Uses'}
              </div>
              {selected.dependsOn.length === 0 ? (
                <span className="text-[var(--text-secondary)]">
                  {lang === 'fa' || lang === 'prs-af'
                    ? 'تنها کتابخانه استاندارد پایتون'
                    : lang === 'tg'
                    ? 'Танҳо китобхонаи стандартии Python'
                    : 'Python standard library only'}
                </span>
              ) : (
                <div className="flex flex-wrap gap-1.5" dir="ltr">
                  {selected.dependsOn.map((dep) => (
                    <button
                      key={dep}
                      type="button"
                      onClick={() => setSelectedId(dep)}
                      className="font-mono text-[11px] text-[var(--accent)] hover:underline cursor-pointer min-h-[44px] inline-flex items-center px-1.5"
                    >
                      parsikit.{dep}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {dependents.length > 0 && (
              <div className="space-y-1.5 pt-4 border-t border-[var(--border)] text-xs">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  {lang === 'fa' || lang === 'prs-af' ? 'مورد استفاده در' : lang === 'tg' ? 'Истифода дар' : 'Used by'}
                </div>
                <div className="flex flex-wrap gap-1.5" dir="ltr">
                  {dependents.map((dep) => (
                    <button
                      key={dep.id}
                      type="button"
                      onClick={() => setSelectedId(dep.id)}
                      className="font-mono text-[11px] text-[var(--primary)] hover:underline cursor-pointer min-h-[44px] inline-flex items-center px-1.5"
                    >
                      {dep.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => navigateToDoc(selected.docSlug)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] hover:underline cursor-pointer min-h-[44px] pt-1"
            >
              <span>
                {lang === 'fa' || lang === 'prs-af'
                  ? 'مشاهده مستندات'
                  : lang === 'tg'
                  ? 'Мутолиаи ҳуҷҷат'
                  : 'Open module docs'}
              </span>
              {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
