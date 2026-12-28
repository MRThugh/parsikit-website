import React from 'react';
import { Copy, Check, AlertCircle } from 'lucide-react';
import { useCopyFeedback } from '../../lib/clipboard';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  errorLabel?: string;
  className?: string;
  size?: 'sm' | 'md';
}

export function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied!',
  errorLabel = 'Copy failed',
  className = '',
  size = 'md',
}: CopyButtonProps) {
  const { status, copy } = useCopyFeedback(2000);
  const isCopied = status === 'copied';
  const isError = status === 'error';

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    void copy(text);
  };

  const activeLabel = isCopied ? copiedLabel : isError ? errorLabel : label;
  const isSmall = size === 'sm';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={activeLabel}
      title={activeLabel}
      aria-live="polite"
      className={`group relative inline-flex items-center justify-center gap-1.5 rounded-lg border font-mono transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.97] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
        isSmall ? 'px-2.5 py-1.5 text-[11px] min-h-[44px] min-w-[44px]' : 'px-3 py-2 text-xs min-h-[44px] min-w-[44px]'
      } ${
        isCopied
          ? 'bg-[var(--success-surface)] border-[var(--success)]/35 text-[var(--success)] font-semibold'
          : isError
          ? 'bg-[var(--error-surface)] border-[var(--error)]/35 text-[var(--error)] font-semibold'
          : 'bg-[var(--surface-elevated)] border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--primary)] hover:bg-[var(--primary-surface)]'
      } ${className}`}
    >
      <span className="relative flex items-center justify-center w-3.5 h-3.5" aria-hidden="true">
        {isCopied ? (
          <Check className="w-3.5 h-3.5 pk-copy-pop" />
        ) : isError ? (
          <AlertCircle className="w-3.5 h-3.5 pk-copy-pop" />
        ) : (
          <Copy className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100 transition-opacity" />
        )}
      </span>
      <span>{activeLabel}</span>
    </button>
  );
}
