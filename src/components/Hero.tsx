import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Copy,
  Check,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Github,
  Terminal,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { REPO_METADATA } from '../data/repoMetadata';
import { getTranslations } from '../i18n/translations';
import { Button } from './ui/Button';
import { CodeBlock } from './CodeBlock';
import { InteractiveBrandMark } from './InteractiveBrandMark';
import { useCopyFeedback } from '../lib/clipboard';
import { MOTION_TRANSITIONS, panelSwitchVariants } from '../lib/motion';

type HeroTab = 'calendar' | 'extraction' | 'text' | 'validation' | 'currency' | 'models';

export function Hero() {
  const { lang, setRoute, navigateToDoc, isRtl } = useApp();
  const { status: installCopyStatus, copy: copyInstall } = useCopyFeedback(1800);
  const [activeTab, setActiveTab] = useState<HeroTab>('calendar');

  const t = getTranslations(lang);
  const copiedInstall = installCopyStatus === 'copied';
  const copyErrorInstall = installCopyStatus === 'error';
  const copyErrorLabel =
    lang === 'fa' || lang === 'prs-af'
      ? 'خطا در کپی'
      : lang === 'tg'
      ? 'Хатои нусха'
      : 'Copy failed';

  const copyInstallCommand = () => {
    void copyInstall('pip install parsikit');
  };

  // All snippets verified directly against ParsiKit v3.3.4 docs and examples/
  const codeSnippets: Record<HeroTab, { title: string; code: string }> = {
    calendar: {
      title: 'calendar_engine.py',
      code: `from parsikit.calendar import CalendarEngine

ir = CalendarEngine("IR")
af = CalendarEngine("AF", locale="ps-AF", afghan_mode="kabul_astronomical")
tj = CalendarEngine("TJ")

print(ir.format_date(1404, 1, 1, pattern="DD MMMM YYYY"))
print(ir.count_workdays((1404, 1, 1), (1404, 1, 31)))

# Supported profiles: IR (Tehran), AF (Kabul), TJ (Dushanbe)
print(CalendarEngine.supported_countries())  # ('IR', 'AF', 'TJ')`,
    },
    extraction: {
      title: 'extract_data.py',
      code: `from parsikit import extract_iranian_data

sample = "شماره تماس: ۰۹۱۲۳۴۵۶۷۸۹ | شبا: IR062960000000100324200001"
for match in extract_iranian_data(sample, mask=True):
    print(
        match.type,
        match.normalized_value,
        match.masked_value,
        (match.start, match.end),
    )`,
    },
    text: {
      title: 'text_processing.py',
      code: `import parsikit

raw = "ي كافيه كتاب ها رو برداري و بري"
clean = parsikit.standardize_persian(raw)
print(clean)
# 'ی کافیه کتاب‌ها رو برداری و بری'

# Protect URLs, emails, and technical tokens
sanitized = parsikit.clean_text("نسخه Python 3.13 در https://example.com")

# Dictionary-backed SEO slug generation
print(parsikit.slugify("راهنمای سریع پایتون"))
# 'rahnamaye-sarie-python'`,
    },
    validation: {
      title: 'validation.py',
      code: `import parsikit

# National Code (Modulo 11 checksum)
print(parsikit.is_valid_national_code("0010123458"))  # True

# Bank Card (Luhn + BIN lookup)
card = "6037991122334455"
print(parsikit.is_valid_card_number(card))   # True
print(parsikit.detect_bank_from_card(card))  # 'بانک ملی ایران'

# Hardened PII masking (v3.3.4 full-masks invalid inputs)
print(parsikit.mask_mobile("0912345678"))    # '**********'
print(parsikit.mask_card(card))              # '6037-99**-****-4455'`,
    },
    currency: {
      title: 'numbers_and_currency.py',
      code: `import parsikit

price_rial = 35000000
toman = parsikit.rial_to_toman(price_rial)  # 3500000

print(parsikit.number_to_words(toman))
# 'سه میلیون و پانصد هزار'

print(parsikit.format_currency(toman, "toman", persian_digits=True))
print(parsikit.format_currency_to_words(toman, "toman"))

# Value-Added Tax (VAT)
total = parsikit.add_tax_and_toll(12500000, tax_rate=0.10)`,
    },
    models: {
      title: 'domain_models.py',
      code: `from parsikit.models import NationalCode, MobileNumber, BankCard

nc = NationalCode("0010123458")
print(nc.formatted)  # '001-012345-8'
print(nc.masked)     # '001-****45-8'
print(nc.location)

mob = MobileNumber("+989123456789")
print(mob.operator)  # 'MCI'
print(mob.masked)    # '0912***6789'

card = BankCard("6037991122334455")
print(card.masked)   # '6037-99**-****-4455'`,
    },
  };

  const tabs: { id: HeroTab; label: string }[] = [
    { id: 'calendar', label: lang === 'fa' || lang === 'prs-af' ? 'تقویم' : lang === 'tg' ? 'Тақвим' : 'Calendar' },
    { id: 'extraction', label: lang === 'fa' || lang === 'prs-af' ? 'استخراج' : lang === 'tg' ? 'Истихроҷ' : 'Extract' },
    { id: 'text', label: lang === 'fa' || lang === 'prs-af' ? 'متن' : lang === 'tg' ? 'Матн' : 'Text' },
    { id: 'validation', label: lang === 'fa' || lang === 'prs-af' ? 'اعتبارسنجی' : lang === 'tg' ? 'Тасдиқ' : 'Validate' },
    { id: 'currency', label: lang === 'fa' || lang === 'prs-af' ? 'اعداد' : lang === 'tg' ? 'Ададҳо' : 'Currency' },
    { id: 'models', label: lang === 'fa' || lang === 'prs-af' ? 'مدل‌ها' : lang === 'tg' ? 'Моделҳо' : 'Models' },
  ];

  const activeSnippet = codeSnippets[activeTab];

  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--background)]">
      {/* Architectural grid + subtle Persian star intersection lattice */}
      <div className="absolute inset-0 bg-girih-subtle opacity-80 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-girih-stars opacity-65 pointer-events-none" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 62% 52% at 22% 18%, var(--primary-surface), transparent 68%), radial-gradient(ellipse 52% 48% at 78% 36%, var(--accent-surface), transparent 66%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 md:pt-16 md:pb-20">
        {/* Asymmetric Signature Hero Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Start Column: Editorial Positioning & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-start order-2 lg:order-1"
          >
            {/* Unboxed Metadata Line */}
            <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 text-xs text-[var(--text-muted)] mb-5 tabular-nums">
              <span className="text-[var(--primary)] font-semibold font-mono" dir="ltr">
                v{REPO_METADATA.version}
              </span>
              <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                <span aria-hidden="true">·</span>
                <span className="font-mono" dir="ltr">Python {REPO_METADATA.pythonRequirement}</span>
              </span>
              <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                <span aria-hidden="true">·</span>
                <span className={isRtl ? '' : 'font-mono'}>
                  {lang === 'fa' || lang === 'prs-af'
                    ? 'صفر وابستگی'
                    : lang === 'tg'
                    ? 'Бе вобастагӣ'
                    : 'Zero deps'}
                </span>
              </span>
              <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                <span aria-hidden="true">·</span>
                <span className="font-mono" dir="ltr">{REPO_METADATA.license}</span>
              </span>
            </div>

            <h1
              className="font-bold tracking-tight text-[var(--text-primary)] leading-[1.12] mb-5 max-w-2xl"
              style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.4rem)' }}
            >
              {t.hero.headlinePart1}
              <span className="text-[var(--primary)]">{t.hero.headlineHighlight}</span>
              {t.hero.headlinePart2}
            </h1>

            <p className="text-base sm:text-[17px] text-[var(--text-secondary)] leading-relaxed mb-8 max-w-xl">
              {t.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <Button variant="primary" size="md" onClick={() => navigateToDoc('installation')}>
                <span>{t.hero.exploreDocs}</span>
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </Button>

              <a
                href={REPO_METADATA.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-medium bg-[var(--surface)] hover:bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap"
              >
                <Github className="w-4 h-4" />
                <span>
                  {lang === 'fa' || lang === 'prs-af'
                    ? 'مشاهده در GitHub'
                    : lang === 'tg'
                    ? 'Дар GitHub дидан'
                    : 'View on GitHub'}
                </span>
              </a>
            </div>

            {/* Illuminated Install Command Strip */}
            <div
              dir="ltr"
              className="pk-install-strip w-full max-w-md flex items-center justify-between gap-2 sm:gap-3 pl-4 pr-1.5 py-1.5 rounded-lg bg-[var(--code-background)] border border-[var(--code-border)] text-[var(--code-text)]"
            >
              <div className="flex items-center gap-2.5 font-mono text-sm overflow-x-auto min-w-0">
                <span className="text-[var(--code-prompt)] select-none">$</span>
                <span className="select-all whitespace-nowrap">pip install parsikit</span>
              </div>
              <button
                type="button"
                onClick={copyInstallCommand}
                aria-label={copiedInstall ? t.hero.copied : copyErrorInstall ? copyErrorLabel : t.hero.copyCmd}
                aria-live="polite"
                className={`flex items-center justify-center gap-1.5 px-3 py-2 min-h-[44px] min-w-[44px] rounded-md text-xs transition-[color,background-color,transform] duration-150 active:scale-[0.97] cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--code-prompt)] ${
                  copiedInstall
                    ? 'text-[var(--code-success)] bg-[var(--code-surface-subtle)]'
                    : copyErrorInstall
                    ? 'text-[var(--code-error)] bg-[var(--code-surface-subtle)]'
                    : 'text-[var(--code-muted)] hover:text-[var(--code-text)] hover:bg-[var(--code-surface-subtle)]'
                }`}
              >
                {copiedInstall ? (
                  <>
                    <Check className="w-3.5 h-3.5 pk-copy-pop" aria-hidden="true" />
                    <span>{t.hero.copied}</span>
                  </>
                ) : copyErrorInstall ? (
                  <>
                    <AlertCircle className="w-3.5 h-3.5 pk-copy-pop" aria-hidden="true" />
                    <span>{copyErrorLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.hero.copyCmd}</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setRoute('playground')}
              className="mt-3 inline-flex items-center gap-1.5 min-h-[44px] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>{t.hero.livePlayground}</span>
              {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
            </button>
          </motion.div>

          {/* End Column: Signature Interactive Brand Mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2"
          >
            <InteractiveBrandMark />
          </motion.div>
        </div>

        {/* Lower Verified Python Snippet Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 lg:mt-16 pt-10 border-t border-[var(--border)]/80"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <span className={`text-xs text-[var(--text-muted)] ${isRtl ? '' : 'font-mono'}`}>
              {lang === 'fa' || lang === 'prs-af'
                ? 'نمونه‌های تأییدشده پایتون'
                : lang === 'tg'
                ? 'Намунаҳои тасдиқшудаи Python'
                : 'Verified Python quick examples'}
            </span>
            <div
              role="tablist"
              aria-label="ParsiKit code examples"
              className="flex items-center gap-1 p-1 rounded-lg bg-[var(--background-secondary)] border border-[var(--border)] overflow-x-auto max-w-full"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[44px] min-w-[44px] inline-flex items-center justify-center ${
                      isActive
                        ? 'text-[var(--text-primary)] font-semibold'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="heroCodeTabPill"
                        className="absolute inset-0 rounded-md bg-[var(--surface)] border border-[var(--border)]"
                        transition={MOTION_TRANSITIONS.spring}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={panelSwitchVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <CodeBlock
                title={activeSnippet.title}
                language="python"
                code={activeSnippet.code}
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
