import React, { useState, useMemo } from 'react';
import { Check, Copy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getTranslations } from '../i18n/translations';
import { tokenizeCode, getTokenClassName } from '../lib/highlight';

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
  const [copied, setCopied] = useState(false);
  const { lang } = useApp();
  const t = getTranslations(lang);

  const trimmed = code.trim();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(trimmed);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = trimmed;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const lines = useMemo(() => {
    return trimmed.split('\n').map((line) => tokenizeCode(line, language));
  }, [trimmed, language]);

  return (
    <div
      dir="ltr"
      className={`pk-code-surface rounded-xl border border-[#243832] bg-[#0F1B18] text-[#E6EFEA] overflow-hidden ${className}`}
    >
      {/* Clean Minimal Code Header */}
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-[#0A1311] border-b border-[#1E312C] text-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          {title ? (
            <span className="font-mono text-[#E6EFEA] font-medium truncate">{title}</span>
          ) : (
            <span className="font-mono text-[#8AD7CB] font-medium">{language.toLowerCase()}</span>
          )}
          {title && (
            <>
              <span aria-hidden="true" className="text-[#3C544D]">·</span>
              <span className="font-mono text-[#8CA39B] shrink-0">{language.toLowerCase()}</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? t.hero.copied : t.hero.copyCmd}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-sans text-[#B1C0B8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#69C5B7]"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#76D6A0]" />
              <span className="text-[#76D6A0] font-medium">{t.hero.copied}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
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
                <span className="table-cell pr-4 select-none text-[#536D65] text-right w-8 text-xs tabular-nums">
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
