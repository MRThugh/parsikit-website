import React, { useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  CreditCard,
  Coins,
  Calendar,
  Smartphone,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  AlertCircle,
  Info,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useCopyFeedback } from '../lib/clipboard';
import {
  toPersianDigits,
  numberToWords,
  rialToToman,
  formatPersianCurrency,
} from '../lib/persianNumber';
import {
  isValidNationalCode,
  isValidCardNumber,
  detectBank,
  detectMobileOperator,
  maskCard,
  maskMobile,
  maskNationalCode,
  cleanText,
} from '../lib/validation';
import {
  gregorianToJalali,
  isJalaliLeap,
  formatJalaliDate,
} from '../lib/jalali';
import { getTranslations } from '../i18n/translations';

export function InteractivePlayground() {
  const { lang, isRtl } = useApp();
  const t = getTranslations(lang);

  const [activeTool, setActiveTool] = useState<
    'text' | 'national_code' | 'bank_card' | 'number_words' | 'calendar' | 'mobile'
  >('text');

  // Tool 1: Text & ZWNJ
  const [textInput, setTextInput] = useState('می خواهم كتاب ها را باز كنم و بررسی كنم.');
  const textResult = cleanText(textInput);

  // Tool 2: National Code
  const [nationalCodeInput, setNationalCodeInput] = useState('0010123458');
  const isNationalCodeValid = isValidNationalCode(nationalCodeInput);

  // Tool 3: Bank Card
  const [cardInput, setCardInput] = useState('6037991122334455');
  const isCardValid = isValidCardNumber(cardInput);
  const detectedBank = detectBank(cardInput);

  // Tool 4: Number Words
  const [numberInput, setNumberInput] = useState('3500000');
  const numberWordsResult = numberToWords(numberInput);

  // Tool 5: Calendar
  const [selectedYear, setSelectedYear] = useState(2026);
  const [selectedMonth, setSelectedMonth] = useState(10);
  const [selectedDay, setSelectedDay] = useState(21);
  const jalaliDate = gregorianToJalali(selectedYear, selectedMonth, selectedDay);
  const jalaliIsLeap = isJalaliLeap(jalaliDate.jy);

  // Tool 6: Mobile
  const [mobileInput, setMobileInput] = useState('09121234567');
  const mobileOperator = detectMobileOperator(mobileInput);

  const { status: copyStatus, copiedKey, copy } = useCopyFeedback(1800);
  const copyText = (val: string, key: string) => {
    void copy(val, key);
  };
  const copyErrorLabel =
    lang === 'fa' || lang === 'prs-af' ? 'خطا در کپی' : lang === 'tg' ? 'Хатои нусха' : 'Copy failed';

  const tools = [
    { id: 'text' as const, name: t.playground.tools.text.name, icon: Sparkles },
    { id: 'national_code' as const, name: t.playground.tools.nationalCode.name, icon: ShieldCheck },
    { id: 'bank_card' as const, name: t.playground.tools.bankCard.name, icon: CreditCard },
    { id: 'number_words' as const, name: t.playground.tools.numberWords.name, icon: Coins },
    { id: 'calendar' as const, name: t.playground.tools.calendar.name, icon: Calendar },
    { id: 'mobile' as const, name: t.playground.tools.mobile.name, icon: Smartphone },
  ];

  const inputClass =
    'pk-input-lab w-full p-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] min-h-[44px]';

  return (
    <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl mb-10">
        <div className="text-xs font-mono text-[var(--primary)] uppercase tracking-wider mb-2 font-semibold">
          {t.playground.runOnline}
        </div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
          {t.playground.title}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {t.playground.subtitle}
        </p>
      </div>

      {/* Tool Selector Tabs */}
      <div
        role="tablist"
        aria-label={t.playground.title}
        className="flex items-center flex-wrap gap-0.5 border-b border-[var(--border)] mb-8 pb-px"
      >
        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTool(tool.id)}
              className={`flex items-center gap-1.5 px-2.5 py-2.5 text-xs font-medium transition-colors shrink-0 cursor-pointer border-b-2 -mb-px min-h-[44px] ${
                isActive
                  ? 'border-[var(--primary)] text-[var(--primary)] font-semibold bg-[var(--primary-surface)]/50 rounded-t-lg'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]/60 rounded-t-lg'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tool.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Playground Surface */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        {/* Tool 1: Text Cleansing */}
        {activeTool === 'text' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="flex flex-col gap-3">
              <label
                htmlFor="raw-text-input"
                className="text-sm font-semibold text-[var(--text-primary)]"
              >
                {t.playground.tools.text.inputLabel}
              </label>
              <textarea
                id="raw-text-input"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                rows={5}
                className={`${inputClass} text-sm leading-relaxed`}
                placeholder={isRtl ? 'متن خود را اینجا تایپ کنید...' : 'Type or paste text here...'}
              />
              <div className="flex items-center gap-2 text-xs flex-wrap">
                <button
                  type="button"
                  onClick={() => setTextInput('می خواهم كتاب ها و نوشته هایم را با كیفیت بالا منتشر كنم.')}
                  className="text-[var(--primary)] hover:underline cursor-pointer min-h-[44px] px-2 inline-flex items-center font-medium"
                >
                  {isRtl ? 'بارگذاری نمونه ۱' : 'Load Sample 1'}
                </button>
                <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => setTextInput('آن ها نمی توانند با سرعت بیش تر حركت كنند')}
                  className="text-[var(--primary)] hover:underline cursor-pointer min-h-[44px] px-2 inline-flex items-center font-medium"
                >
                  {isRtl ? 'بارگذاری نمونه ۲' : 'Load Sample 2'}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  {t.playground.tools.text.outputLabel}
                </span>
                <button
                  type="button"
                  onClick={() => copyText(textResult.cleaned, 'text')}
                  aria-live="polite"
                  className={`text-xs flex items-center justify-center gap-1.5 cursor-pointer min-h-[44px] min-w-[44px] px-3 py-2 rounded-lg transition-colors ${
                    copiedKey === 'text' && copyStatus === 'copied'
                      ? 'text-[var(--success)] bg-[var(--success-surface)]'
                      : copiedKey === 'text' && copyStatus === 'error'
                      ? 'text-[var(--error)] bg-[var(--error-surface)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--background-secondary)]'
                  }`}
                >
                  {copiedKey === 'text' && copyStatus === 'copied' ? (
                    <Check className="w-3.5 h-3.5 pk-copy-pop" aria-hidden="true" />
                  ) : copiedKey === 'text' && copyStatus === 'error' ? (
                    <AlertCircle className="w-3.5 h-3.5 pk-copy-pop" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copiedKey === 'text' && copyStatus === 'copied'
                      ? isRtl
                        ? 'کپی شد'
                        : 'Copied'
                      : copiedKey === 'text' && copyStatus === 'error'
                      ? copyErrorLabel
                      : isRtl
                      ? 'کپی'
                      : 'Copy'}
                  </span>
                </button>
              </div>

              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--text-primary)] text-sm leading-relaxed min-h-[128px]">
                {textResult.cleaned || (
                  <span className="text-[var(--text-muted)]">
                    {isRtl ? 'متنی برای نمایش وجود ندارد' : 'No output'}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-[var(--text-secondary)] pt-2 border-t border-[var(--border)] flex-wrap tabular-nums">
                <span>
                  {isRtl
                    ? `نیم‌فاصله‌های اعمال‌شده: ${toPersianDigits(textResult.zwnjCount)}`
                    : `ZWNJs inserted: ${textResult.zwnjCount}`}
                </span>
                <span className="text-[var(--border-strong)]">·</span>
                <span>
                  {isRtl
                    ? `اصلاحات حروف عربی: ${toPersianDigits(textResult.replacements)}`
                    : `Replaced glyphs: ${textResult.replacements}`}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tool 2: National Code Validator */}
        {activeTool === 'national_code' && (
          <div className="max-w-2xl mx-auto flex flex-col gap-6">
            <div>
              <label
                htmlFor="national-code-input"
                className="block text-sm font-semibold text-[var(--text-primary)] mb-2"
              >
                {t.playground.tools.nationalCode.inputLabel}
              </label>
              <input
                id="national-code-input"
                type="text"
                maxLength={10}
                value={nationalCodeInput}
                onChange={(e) => setNationalCodeInput(e.target.value)}
                dir="ltr"
                aria-invalid={nationalCodeInput.length > 0 && !isNationalCodeValid}
                className={`${inputClass} text-base font-mono tracking-wider`}
                placeholder="0010123458"
              />

              <div className="mt-2.5 flex items-center gap-3 text-xs flex-wrap">
                <span className="text-[var(--text-muted)]">
                  {isRtl ? 'کدهای نمونه:' : 'Sample codes:'}
                </span>
                <button
                  type="button"
                  onClick={() => setNationalCodeInput('0010123458')}
                  className="text-[var(--primary)] hover:underline cursor-pointer font-mono min-h-[44px] px-2 inline-flex items-center font-medium"
                >
                  0010123458 ({isRtl ? 'معتبر' : 'Valid'})
                </button>
                <button
                  type="button"
                  onClick={() => setNationalCodeInput('0010350829')}
                  className="text-[var(--primary)] hover:underline cursor-pointer font-mono min-h-[44px] px-2 inline-flex items-center font-medium"
                >
                  0010350829 ({isRtl ? 'معتبر' : 'Valid'})
                </button>
                <button
                  type="button"
                  onClick={() => setNationalCodeInput('1111111111')}
                  className="text-[var(--error)] hover:underline cursor-pointer font-mono min-h-[44px] px-2 inline-flex items-center font-medium"
                >
                  1111111111 ({isRtl ? 'نامعتبر' : 'Invalid'})
                </button>
              </div>
            </div>

            <div
              role="status"
              className={`p-5 rounded-xl border flex items-start gap-3.5 ${
                isNationalCodeValid
                  ? 'bg-[var(--success-surface)] border-[var(--success)]/30 text-[var(--text-primary)]'
                  : 'bg-[var(--error-surface)] border-[var(--error)]/30 text-[var(--text-primary)]'
              }`}
            >
              {isNationalCodeValid ? (
                <CheckCircle2 className="w-5 h-5 text-[var(--success)] shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-[var(--error)] shrink-0 mt-0.5" />
              )}
              <div className="flex flex-col gap-1 flex-1">
                <div className="font-semibold text-sm sm:text-base">
                  {isNationalCodeValid
                    ? t.playground.tools.nationalCode.validMsg
                    : t.playground.tools.nationalCode.invalidMsg}
                </div>
                <div className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {isNationalCodeValid
                    ? isRtl
                      ? `نمای ماسک‌شده جهت ثبت امن لاگ‌ها: ${maskNationalCode(nationalCodeInput)}`
                      : `Masked representation for safe logging: ${maskNationalCode(nationalCodeInput)}`
                    : isRtl
                    ? 'کد ملی باید دقیقا ۱۰ رقم بوده، تمام ارقام یکسان نباشد و باقیمانده ضرایب با رقم کنترل مطابقت داشته باشد.'
                    : 'Must be 10 digits, cannot contain 10 identical digits, and the 10th digit must match weighted modulo 11.'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tool 3: Bank Card & Luhn Check */}
        {activeTool === 'bank_card' && (
          <div className="max-w-2xl mx-auto flex flex-col gap-6">
            <div>
              <label
                htmlFor="card-number-input"
                className="block text-sm font-semibold text-[var(--text-primary)] mb-2"
              >
                {t.playground.tools.bankCard.inputLabel}
              </label>
              <input
                id="card-number-input"
                type="text"
                maxLength={19}
                value={cardInput}
                onChange={(e) => setCardInput(e.target.value)}
                dir="ltr"
                aria-invalid={cardInput.length > 0 && !isCardValid}
                className={`${inputClass} text-base font-mono tracking-wider`}
                placeholder="6037991122334455"
              />

              <div className="mt-2.5 flex items-center gap-3 text-xs flex-wrap">
                <span className="text-[var(--text-muted)]">
                  {isRtl ? 'کارت‌های نمونه:' : 'Samples:'}
                </span>
                <button
                  type="button"
                  onClick={() => setCardInput('6037991122334455')}
                  className="text-[var(--primary)] hover:underline cursor-pointer font-mono min-h-[44px] px-2 inline-flex items-center font-medium"
                >
                  {isRtl ? 'بانک ملی' : 'Bank Melli'} (603799...)
                </button>
                <button
                  type="button"
                  onClick={() => setCardInput('6104331234567890')}
                  className="text-[var(--primary)] hover:underline cursor-pointer font-mono min-h-[44px] px-2 inline-flex items-center font-medium"
                >
                  {isRtl ? 'بانک ملت' : 'Bank Mellat'} (610433...)
                </button>
                <button
                  type="button"
                  onClick={() => setCardInput('6219861011121314')}
                  className="text-[var(--primary)] hover:underline cursor-pointer font-mono min-h-[44px] px-2 inline-flex items-center font-medium"
                >
                  {isRtl ? 'بانک سامان' : 'Saman Bank'} (621986...)
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-[var(--code-background)] border border-[var(--code-border)] text-[var(--code-text)]">
              <div className="flex items-center justify-between gap-2 mb-8">
                <span className="font-semibold text-sm tracking-wide truncate">
                  {detectedBank
                    ? isRtl
                      ? detectedBank.nameFa
                      : detectedBank.nameEn
                    : isRtl
                    ? 'شبکه شتاب ایران'
                    : 'Shetab Banking Network'}
                </span>
                <span className="font-mono text-xs text-[var(--code-accent)] shrink-0" dir="ltr">
                  BIN {cardInput.replace(/\D/g, '').slice(0, 6) || '------'}
                </span>
              </div>

              <div
                className="font-mono text-lg sm:text-2xl tracking-wider sm:tracking-widest text-center mb-8 tabular-nums overflow-x-auto"
                dir="ltr"
              >
                {cardInput.match(/.{1,4}/g)?.join('  ') || cardInput}
              </div>

              <div className="flex items-center justify-between text-xs text-[var(--code-muted)] flex-wrap gap-3 pt-4 border-t border-[var(--code-border)]">
                <div>
                  <span className="block text-[var(--code-muted)] mb-0.5">
                    {isRtl ? 'ماسک امنیتی PII' : 'Safe Masked View'}
                  </span>
                  <span className="font-mono font-medium text-[var(--code-text)]" dir="ltr">
                    {maskCard(cardInput)}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-semibold">
                  {isCardValid ? (
                    <span className="text-[var(--code-success)] flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      {t.playground.tools.bankCard.validMsg}
                    </span>
                  ) : (
                    <span className="text-[var(--code-error)] flex items-center gap-1.5">
                      <XCircle className="w-4 h-4" aria-hidden="true" />
                      {t.playground.tools.bankCard.invalidMsg}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tool 4: Number to Persian Words & Currency */}
        {activeTool === 'number_words' && (
          <div className="max-w-2xl mx-auto flex flex-col gap-6">
            <div>
              <label
                htmlFor="amount-number-input"
                className="block text-sm font-semibold text-[var(--text-primary)] mb-2"
              >
                {t.playground.tools.numberWords.inputLabel}
              </label>
              <input
                id="amount-number-input"
                type="text"
                value={numberInput}
                onChange={(e) => setNumberInput(e.target.value)}
                dir="ltr"
                className={`${inputClass} text-lg font-mono tracking-wider tabular-nums`}
                placeholder="3500000"
              />

              <div className="mt-2.5 flex items-center gap-2 text-xs flex-wrap">
                <span className="text-[var(--text-muted)]">
                  {isRtl ? 'مقادیر سریع:' : 'Quick samples:'}
                </span>
                {['12000', '350000', '12450000', '1000000000'].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setNumberInput(num)}
                    className="px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--primary)]/50 text-[var(--text-primary)] font-mono transition-colors cursor-pointer min-h-[44px] min-w-[44px] inline-flex items-center justify-center tabular-nums"
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--background)]">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] block mb-2 font-semibold">
                {t.playground.tools.numberWords.wordsLabel}
              </span>
              <div className="text-lg sm:text-xl font-bold text-[var(--primary)] leading-relaxed">
                {numberWordsResult || '—'}
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[var(--text-muted)] block mb-1">
                    {isRtl ? 'قالب‌بندی ریال:' : 'Rial formatting:'}
                  </span>
                  <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                    {formatPersianCurrency(numberInput, 'ریال')}
                  </span>
                </div>
                <div>
                  <span className="text-[var(--text-muted)] block mb-1">
                    {isRtl ? 'معادل به تومان:' : 'Toman conversion:'}
                  </span>
                  <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                    {formatPersianCurrency(rialToToman(numberInput), 'تومان')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tool 5: Jalali Calendar */}
        {activeTool === 'calendar' && (
          <div className="max-w-2xl mx-auto flex flex-col gap-6">
            <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="cal-year-input"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
                >
                  {t.playground.tools.calendar.yearLabel}
                </label>
                <input
                  id="cal-year-input"
                  type="number"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(Number(e.target.value))}
                  dir="ltr"
                  className={`${inputClass} font-mono text-center p-2.5 tabular-nums`}
                />
              </div>
              <div>
                <label
                  htmlFor="cal-month-input"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
                >
                  {t.playground.tools.calendar.monthLabel}
                </label>
                <input
                  id="cal-month-input"
                  type="number"
                  min={1}
                  max={12}
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(Number(e.target.value))}
                  dir="ltr"
                  className={`${inputClass} font-mono text-center p-2.5 tabular-nums`}
                />
              </div>
              <div>
                <label
                  htmlFor="cal-day-input"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
                >
                  {t.playground.tools.calendar.dayLabel}
                </label>
                <input
                  id="cal-day-input"
                  type="number"
                  min={1}
                  max={31}
                  value={selectedDay}
                  onChange={(e) => setSelectedDay(Number(e.target.value))}
                  dir="ltr"
                  className={`${inputClass} font-mono text-center p-2.5 tabular-nums`}
                />
              </div>
            </div>

            <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--background)]">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] block mb-2 font-semibold">
                {t.playground.tools.calendar.jalaliResult}
              </span>
              <div className="text-xl sm:text-2xl font-bold text-[var(--primary)] leading-relaxed mb-4 tabular-nums">
                {formatJalaliDate(jalaliDate.jy, jalaliDate.jm, jalaliDate.jd)}
              </div>

              <div className="flex items-center justify-between text-xs pt-4 border-t border-[var(--border)] gap-3 flex-wrap">
                <span className="text-[var(--text-secondary)]">
                  {t.playground.tools.calendar.leapLabel}
                </span>
                <span
                  className={`font-semibold inline-flex items-center gap-1.5 ${
                    jalaliIsLeap ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
                  }`}
                >
                  <Info className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {jalaliIsLeap
                      ? isRtl
                        ? 'سال کبیسه نجومی (۳۶۶ روز)'
                        : 'Astronomical Leap Year (366 days)'
                      : isRtl
                      ? 'سال عادی (۳۶۵ روز)'
                      : 'Standard Year (365 days)'}
                  </span>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tool 6: Mobile Operator & Masking */}
        {activeTool === 'mobile' && (
          <div className="max-w-2xl mx-auto flex flex-col gap-6">
            <div>
              <label
                htmlFor="mobile-number-input"
                className="block text-sm font-semibold text-[var(--text-primary)] mb-2"
              >
                {t.playground.tools.mobile.inputLabel}
              </label>
              <input
                id="mobile-number-input"
                type="text"
                maxLength={13}
                value={mobileInput}
                onChange={(e) => setMobileInput(e.target.value)}
                dir="ltr"
                className={`${inputClass} text-base font-mono tracking-wider`}
                placeholder="09121234567"
              />

              <div className="mt-2.5 flex items-center gap-2 text-xs flex-wrap">
                <span className="text-[var(--text-muted)]">
                  {isRtl ? 'شماره‌های تست:' : 'Test numbers:'}
                </span>
                {['09121234567', '09351234567', '09211234567'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMobileInput(m)}
                    className="px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--primary)]/50 text-[var(--text-primary)] font-mono transition-colors cursor-pointer min-h-[44px] min-w-[44px] inline-flex items-center justify-center"
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--background)] flex flex-col gap-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--text-secondary)]">
                  {t.playground.tools.mobile.operatorLabel}
                </span>
                <span className="font-semibold text-[var(--primary)]">
                  {mobileOperator
                    ? isRtl
                      ? mobileOperator.nameFa
                      : mobileOperator.nameEn
                    : isRtl
                    ? 'نامشخص'
                    : 'Unknown'}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm pt-3 border-t border-[var(--border)]">
                <span className="text-[var(--text-secondary)]">
                  {t.playground.tools.mobile.maskedLabel}
                </span>
                <span className="font-mono font-semibold text-[var(--text-primary)]" dir="ltr">
                  {maskMobile(mobileInput)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Client-side execution disclosure */}
        <p className="mt-8 pt-4 border-t border-[var(--border)] text-center text-xs text-[var(--text-muted)] leading-relaxed">
          {isRtl
            ? 'اجرای محلی در مرورگر: الگوریتم‌های بالا با پیاده‌سازی مستقل تایپ‌اسکریپت و بدون ارسال اطلاعات به سرور خارجی اجرا می‌شوند.'
            : lang === 'tg'
            ? 'Иҷрои маҳаллӣ дар браузер: Алгоритмҳо комилан дар дохили браузери шумо бидуни фиристодани додаҳо ба серверҳои беруна иҷро мешаванд.'
            : 'Client-side execution: All playground checks run locally in your browser using standalone TypeScript implementations with no external backend calls.'}
        </p>
      </div>
    </section>
  );
}
