import React, { useMemo } from 'react';
import { Check, Copy, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getTranslations } from '../i18n/translations';
import { tokenizeCode, getTokenClassName } from '../lib/highlight';
import { useCopyFeedback } from '../lib/clipboard';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  showLineNumbers?: boolean;
  className?: string;
}

export function CodeBlock({
  code,
  language = 'python',
  title,
  showLineNumbers = false,
  className = '',
}: CodeBlockProps) {
  const { status, copy } = useCopyFeedback(1800);
  const { lang } = useApp();
  const t = getTranslations(lang);

  const trimmed = code.trim();
  const isCopied = status === 'copied';
  const isError = status === 'error';

  const errorLabel =
    lang === 'fa' || lang === 'prs-af'
      ? 'خطا در کپی'
      : lang === 'tg'
      ? 'Хатои нусха'
      : 'Copy failed';

  const activeLabel = isCopied ? t.hero.copied : isError ? errorLabel : t.hero.copyCmd;

  const lines = useMemo(() => {
    return trimmed.split('\n').map((line) => tokenizeCode(line, language));
  }, [trimmed, language]);

  return (
    <div
      dir="ltr"
      className={`pk-code-surface rounded-xl border border-[var(--code-border)] bg-[var(--code-background)] text-[var(--code-text)] overflow-hidden ${className}`}
    >
      {/* Clean Minimal Code Header */}
      <div className="flex items-center justify-between gap-4 px-4 py-2 bg-[var(--code-header)] border-b border-[var(--code-border)] text-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          {title ? (
            <span className="font-mono text-[var(--code-text)] font-medium truncate">{title}</span>
          ) : (
            <span className="font-mono text-[var(--code-accent)] font-medium">{language.toLowerCase()}</span>
          )}
          {title && (
            <>
              <span aria-hidden="true" className="text-[var(--code-divider)]">·</span>
              <span className="font-mono text-[var(--code-muted)] shrink-0">{language.toLowerCase()}</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => void copy(trimmed)}
          aria-label={activeLabel}
          aria-live="polite"
          className={`flex items-center justify-center gap-1.5 px-2.5 py-2 min-h-[44px] min-w-[44px] rounded-md text-xs font-sans transition-[color,background-color,transform] duration-150 active:scale-[0.97] cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--code-prompt)] ${
            isCopied
              ? 'text-[var(--code-success)] bg-[var(--code-surface-subtle)]'
              : isError
              ? 'text-[var(--code-error)] bg-[var(--code-surface-subtle)]'
              : 'text-[var(--code-muted)] hover:text-[var(--code-text)] hover:bg-[var(--code-surface-subtle)]'
          }`}
        >
          {isCopied ? (
            <>
              <Check className="w-3.5 h-3.5 pk-copy-pop" aria-hidden="true" />
              <span className="font-medium">{t.hero.copied}</span>
            </>
          ) : isError ? (
            <>
              <AlertCircle className="w-3.5 h-3.5 pk-copy-pop" aria-hidden="true" />
              <span className="font-medium">{errorLabel}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.hero.copyCmd}</span>
            </>
          )}
        </button>
      </div>

      {/* Syntax-Highlighted Code Body */}
      <pre dir="ltr" className="p-4 sm:p-5 overflow-x-auto text-[13px] font-mono leading-[1.7] text-left">
        <code>
          {lines.map((tokens, rowIdx) => (
            <div key={rowIdx} className="table-row">
              {showLineNumbers && (
                <span className="table-cell pe-4 select-none text-[var(--code-line-number)] text-end w-8 text-xs tabular-nums">
                  {rowIdx + 1}
                </span>
              )}
              <span className="table-cell">
                {tokens.length === 0
                  ? ' '
                  : tokens.map((tok, tIdx) => {
                      const cls = getTokenClassName(tok.type);
                      return cls ? (
                        <span key={tIdx} className={cls}>
                          {tok.value}
                        </span>
                      ) : (
                        <React.Fragment key={tIdx}>{tok.value}</React.Fragment>
                      );
                    })}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
