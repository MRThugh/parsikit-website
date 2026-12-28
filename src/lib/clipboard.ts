import { useCallback, useEffect, useRef, useState } from 'react';

export type CopyStatus = 'idle' | 'copied' | 'error';

/**
 * Copies text to the clipboard using the async Clipboard API when available
 * in a secure context, falling back to a hidden textarea + execCommand('copy').
 *
 * Returns `true` ONLY when the copy operation genuinely succeeded.
 * Never swallows failures into fake success states.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text) return false;

  // 1. Prefer modern Clipboard API in secure contexts
  if (
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function' &&
    window.isSecureContext !== false
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy execCommand fallback
    }
  }

  // 2. Fallback for non-secure contexts or denied Clipboard API permissions
  if (typeof document === 'undefined' || !document.body) {
    return false;
  }

  let textarea: HTMLTextAreaElement | null = null;
  const previousActive = document.activeElement as HTMLElement | null;

  try {
    textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.setAttribute('aria-hidden', 'true');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';

    document.body.appendChild(textarea);
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

    if (typeof document.execCommand !== 'function') {
      return false;
    }

    return Boolean(document.execCommand('copy'));
  } catch {
    return false;
  } finally {
    if (textarea && textarea.parentNode) {
      textarea.parentNode.removeChild(textarea);
    }
    if (previousActive && typeof previousActive.focus === 'function') {
      try {
        previousActive.focus({ preventScroll: true });
      } catch {
        // Ignore focus restoration errors
      }
    }
  }
}

/**
 * Unmount-safe React hook for copy controls with explicit idle/copied/error state
 * and automatic timer cleanup.
 */
export function useCopyFeedback(resetMs = 2000) {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const mountedRef = useRef(true);
  const requestIdRef = useRef(0);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      requestIdRef.current += 1;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const copy = useCallback(
    async (text: string, key?: string): Promise<boolean> => {
      const requestId = ++requestIdRef.current;
      clearTimer();
      const ok = await copyTextToClipboard(text);

      if (!mountedRef.current || requestId !== requestIdRef.current) return ok;

      setStatus(ok ? 'copied' : 'error');
      setCopiedKey(key ?? '__default__');

      timerRef.current = window.setTimeout(() => {
        if (!mountedRef.current || requestId !== requestIdRef.current) return;
        setStatus('idle');
        setCopiedKey(null);
        timerRef.current = null;
      }, resetMs);

      return ok;
    },
    [clearTimer, resetMs]
  );

  return {
    status,
    copiedKey,
    isCopied: status === 'copied',
    isError: status === 'error',
    copy,
  };
}
