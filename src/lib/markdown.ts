import { marked } from 'marked';
import { getDeploymentBasePath } from '../config/site';
import { highlightCodeToHtml } from './highlight';

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export type UrlClassification =
  | { type: 'external'; protocol: 'http:' | 'https:' | 'mailto:'; href: string }
  | { type: 'anchor'; href: string }
  | { type: 'internal'; href: string }
  | { type: 'unsafe'; reason: string };

/**
 * Classifies a URL using an allowlist approach with case-insensitive scheme parsing.
 *
 * Policy:
 * 1. Control characters: Any leading, trailing, or embedded ASCII control characters (0x00-0x1F, 0x7F-0x9F) are rejected.
 * 2. Protocol-relative URLs (//example.com) are rejected as unsafe because they lack an explicit allowed protocol.
 * 3. In-page anchors (#section) are permitted if they do not contain invalid quote/bracket characters.
 * 4. External URLs: Only http:, https:, and mailto: schemes (case-insensitive) are allowed.
 * 5. Dangerous schemes: javascript:, data:, vbscript:, file:, blob:, intent: (including obfuscated/entity-encoded variants) are rejected.
 * 6. Internal links: Relative documentation paths (e.g. ./text.md, ../guide.md, /fa/docs/...) are permitted.
 */
export function classifyUrl(rawUrl: string): UrlClassification {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { type: 'unsafe', reason: 'empty or invalid URL' };
  }

  // 1. Reject URLs with leading, trailing, or embedded control characters
  if (/[\u0000-\u001F\u007F-\u009F]/.test(rawUrl)) {
    return { type: 'unsafe', reason: 'contains ASCII control characters' };
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { type: 'unsafe', reason: 'whitespace only' };
  }

  // 2. Reject protocol-relative URLs (e.g. //example.com) to prevent scheme inheritance / open redirect attacks
  if (trimmed.startsWith('//')) {
    return {
      type: 'unsafe',
      reason: 'protocol-relative URLs (//) are rejected; explicit scheme is required',
    };
  }

  // 3. Decode HTML entities and percent-encoding to uncover hidden/obfuscated schemes
  let decoded = trimmed;
  decoded = decoded
    .replace(/&#x([0-9a-f]+);?/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#([0-9]+);?/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)));
  try {
    decoded = decodeURIComponent(decoded);
  } catch {}
  const normalized = decoded.replace(/[\u0000-\u001F\u007F-\u009F\s]/g, '').toLowerCase();

  // Deny dangerous scheme strings anywhere in normalized form
  if (
    normalized.startsWith('javascript:') ||
    normalized.startsWith('data:') ||
    normalized.startsWith('vbscript:') ||
    normalized.startsWith('file:') ||
    normalized.startsWith('blob:') ||
    normalized.startsWith('intent:') ||
    normalized.includes('javascript:')
  ) {
    return { type: 'unsafe', reason: 'dangerous scheme detected' };
  }

  // 4. Anchor-only links (#section)
  if (trimmed.startsWith('#')) {
    if (/[<>"']/.test(trimmed)) {
      return { type: 'unsafe', reason: 'anchor contains invalid characters' };
    }
    return { type: 'anchor', href: trimmed };
  }

  // 5. Scheme validation: detect whether the URL specifies an absolute scheme
  const firstColon = trimmed.indexOf(':');
  const firstSlash = trimmed.indexOf('/');
  const firstQuestion = trimmed.indexOf('?');
  const firstHash = trimmed.indexOf('#');

  const hasScheme =
    firstColon !== -1 &&
    (firstSlash === -1 || firstColon < firstSlash) &&
    (firstQuestion === -1 || firstColon < firstQuestion) &&
    (firstHash === -1 || firstColon < firstHash);

  if (hasScheme) {
    try {
      const parsed = new URL(trimmed);
      const protocol = parsed.protocol.toLowerCase();
      if (protocol === 'http:' || protocol === 'https:' || protocol === 'mailto:') {
        return {
          type: 'external',
          protocol: protocol as 'http:' | 'https:' | 'mailto:',
          href: trimmed,
        };
      }
      return { type: 'unsafe', reason: `unsupported scheme ${protocol}` };
    } catch {
      return { type: 'unsafe', reason: 'malformed scheme URL' };
    }
  }

  // 6. Internal relative or root-relative path: reject HTML tags and attribute breakers
  if (/[<>"']/.test(trimmed)) {
    return { type: 'unsafe', reason: 'internal path contains invalid characters' };
  }

  return { type: 'internal', href: trimmed };
}

export function isSafeUrl(rawUrl: string): boolean {
  return classifyUrl(rawUrl).type !== 'unsafe';
}

export function isDangerousScheme(url: string): boolean {
  return !isSafeUrl(url);
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\u0600-\u06FF\u0400-\u04FF]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Resolves relative documentation links relative to the source document's directory.
 * Preserves query parameters, URL fragments, and ensures paths do not escape the doc root.
 * Returns null if the link is malicious or attempts path traversal outside the doc root.
 */
export function resolveRelativeDocLink(
  baseSlug: string | undefined,
  href: string,
  lang?: string
): string | null {
  const classification = classifyUrl(href);
  if (classification.type === 'unsafe') {
    return null;
  }

  // Handle external URLs (case-insensitive http:, https:, mailto:)
  if (classification.type === 'external') {
    return href;
  }

  // Handle in-page anchors
  if (classification.type === 'anchor') {
    return href;
  }

  // Parse path, query, and fragment cleanly
  const hashIdx = href.indexOf('#');
  const pathAndQuery = hashIdx !== -1 ? href.slice(0, hashIdx) : href;
  const hashPart = hashIdx !== -1 ? href.slice(hashIdx) : '';

  const queryIdx = pathAndQuery.indexOf('?');
  let rawPath = queryIdx !== -1 ? pathAndQuery.slice(0, queryIdx) : pathAndQuery;
  const queryPart = queryIdx !== -1 ? pathAndQuery.slice(queryIdx) : '';

  // Clean trailing .md extension
  if (rawPath.endsWith('.md')) {
    rawPath = rawPath.slice(0, -3);
  }

  let resolvedSlug: string;

  // Handle root-relative link (e.g. /docs/installation or /fa/docs/installation)
  const basePath = getDeploymentBasePath();
  if (rawPath.startsWith('/')) {
    let clean = rawPath.replace(/^\/+/, '');
    if (basePath && clean.startsWith(basePath.replace(/^\/+/, ''))) {
      clean = clean.slice(basePath.replace(/^\/+/, '').length).replace(/^\/+/, '');
    }
    for (const l of ['fa', 'en', 'prs-af', 'tg']) {
      if (clean.startsWith(`${l}/docs/`)) {
        clean = clean.slice(`${l}/docs/`.length);
        break;
      }
    }
    if (clean.startsWith('docs/')) {
      clean = clean.slice(5);
    }
    const parts = clean.split('/').filter(Boolean);
    // Check for traversal in root-relative
    if (parts.some((p) => p === '..')) {
      return null;
    }
    resolvedSlug = parts.join('/') || 'index';
  } else {
    // Relative link: resolve against baseSlug's directory
    const dirParts = baseSlug ? baseSlug.split('/') : [];
    if (dirParts.length > 0) {
      dirParts.pop(); // remove file name, retain directory
    }

    const segments = rawPath.split('/');
    const targetParts = [...dirParts];

    for (const seg of segments) {
      if (seg === '.' || seg === '') {
        continue;
      } else if (seg === '..') {
        if (targetParts.length === 0) {
          // Traversal escaped documentation namespace!
          return null;
        }
        targetParts.pop();
      } else {
        targetParts.push(seg);
      }
    }

    resolvedSlug = targetParts.join('/') || 'index';
  }

  const suffix = `${queryPart}${hashPart}`;
  if (lang) {
    return `${basePath}/${lang}/docs/${resolvedSlug}${suffix}`;
  }
  return `${resolvedSlug}${suffix}`;
}

/**
 * Create a secure custom Marked renderer for technical documentation.
 */
function createSecureRenderer(baseSlug?: string, lang?: string) {
  const renderer = new marked.Renderer();
  const seenHeadingIds = new Map<string, number>();

  // 1. Sanitize raw HTML tags to prevent XSS injection
  renderer.html = function ({ text }) {
    return escapeHtml(text);
  };

  // 2. Safe heading with deterministic unique anchor IDs matching build-docs-manifest.ts
  renderer.heading = function ({ tokens, depth }) {
    const text = this.parser.parseInline(tokens);
    const plainText = text.replace(/<[^>]*>/g, '');
    const baseId = slugify(plainText) || `heading-${depth}`;
    const prevCount = seenHeadingIds.get(baseId) || 0;
    const id = prevCount === 0 ? baseId : `${baseId}-${prevCount + 1}`;
    seenHeadingIds.set(baseId, prevCount + 1);
    return `<h${depth} id="${id}" class="scroll-mt-24 group">${text} <a href="#${id}" class="pk-heading-anchor" aria-label="Link to section">#</a></h${depth}>\n`;
  };

  // 3. Safe link with protocol allowlist & directory-aware relative resolution
  renderer.link = function ({ href, title, tokens }) {
    const text = this.parser.parseInline(tokens);
    const rawHref = href || '#';
    const classification = classifyUrl(rawHref);

    if (classification.type === 'unsafe') {
      return `<span class="text-red-500 font-mono text-xs">[unsafe link blocked]</span>`;
    }

    if (classification.type === 'external') {
      const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
      return `<a href="${escapeHtml(rawHref)}"${titleAttr} rel="noopener noreferrer" target="_blank" class="pk-doc-link">${text}</a>`;
    }

    if (classification.type === 'anchor') {
      return `<a href="${escapeHtml(rawHref)}" class="pk-doc-link">${text}</a>`;
    }

    const resolved = resolveRelativeDocLink(baseSlug, rawHref, lang);
    if (!resolved) {
      return `<span class="text-red-500 font-mono text-xs">[unsafe link blocked]</span>`;
    }

    const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
    return `<a href="${escapeHtml(resolved)}"${titleAttr} class="pk-doc-link">${text}</a>`;
  };

  // 4. Safe image renderer with scheme validation
  renderer.image = function ({ href, title, text }) {
    const rawHref = href || '';
    const classification = classifyUrl(rawHref);
    if (classification.type === 'unsafe') {
      return `<span class="text-red-500 font-mono text-xs">[unsafe image blocked]</span>`;
    }
    const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
    const altAttr = text ? ` alt="${escapeHtml(text)}"` : '';
    return `<img src="${escapeHtml(rawHref)}"${altAttr}${titleAttr} class="rounded-xl max-w-full my-5 border border-[var(--border)]" />`;
  };

  // 5. Code block with LTR direction, syntax highlighting, language label, and copy button
  renderer.code = function ({ text, lang: codeLang }) {
    const language = (codeLang || 'text').trim();
    const highlighted = highlightCodeToHtml(text, language);
    const labelText = escapeHtml(language.toLowerCase());
    return `<div class="pk-code-wrap" dir="ltr"><div class="pk-code-bar"><span class="pk-code-lang">${labelText}</span><button type="button" class="pk-copy-btn" data-pk-copy="true" aria-label="Copy code">Copy</button></div><pre dir="ltr" class="pk-code-pre"><code class="language-${labelText}">${highlighted}</code></pre></div>\n`;
  };

  // 6. Inline code with escaping
  renderer.codespan = function ({ text }) {
    return `<code class="pk-inline-code" dir="ltr">${escapeHtml(text)}</code>`;
  };

  return renderer;
}

const ALLOWED_HTML_TAGS = new Set([
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'p', 'br', 'hr', 'blockquote',
  'ul', 'ol', 'li',
  'strong', 'b', 'em', 'i', 'del', 's', 'sup', 'sub', 'mark',
  'pre', 'code', 'span', 'div', 'button',
  'a', 'img',
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
  'input',
]);

const STRIP_CONTENT_TAGS = new Set([
  'script', 'style', 'iframe', 'object', 'embed', 'svg', 'math',
  'template', 'noscript', 'textarea', 'title', 'form', 'applet',
]);

const GLOBAL_ALLOWED_ATTRS = new Set(['class', 'dir', 'id', 'title', 'aria-label']);

const TAG_ALLOWED_ATTRS: Record<string, Set<string>> = {
  a: new Set(['href', 'rel', 'target']),
  img: new Set(['src', 'alt', 'width', 'height', 'loading']),
  button: new Set(['type', 'data-pk-copy']),
  input: new Set(['type', 'checked', 'disabled']),
  th: new Set(['align', 'colspan', 'rowspan', 'scope']),
  td: new Set(['align', 'colspan', 'rowspan']),
};

const VOID_TAGS = new Set(['br', 'hr', 'img', 'input']);

/**
 * Explicit-allowlist HTML sanitizer applied as defense-in-depth over rendered Markdown HTML.
 * - Drops dangerous embedded tags and their inner content (<script>, <iframe>, <svg>, <style>, etc.).
 * - Strips unknown tags (keeping safe text content), all on* event handlers, style/srcdoc/formaction attrs.
 * - Validates href/src URLs strictly through classifyUrl().
 * - Locks <input> strictly to disabled checkboxes (GFM task lists).
 */
export function sanitizeHtml(html: string): string {
  if (!html) return '';

  // 1. Remove HTML comments completely
  let out = html.replace(/<!--[\s\S]*?-->/g, '');

  // 2. Remove dangerous tags along with their inner content (including unclosed trailing tags)
  const dropPattern = Array.from(STRIP_CONTENT_TAGS).join('|');
  const pairedDropRe = new RegExp(`<(${dropPattern})(?:\\s[^>]*)?>[\\s\\S]*?<\\/\\1\\s*>`, 'gi');
  const selfOrOpenDropRe = new RegExp(`<\\/?(?:${dropPattern})(?:\\s[^>]*)?\\/?>`, 'gi');
  // Repeat to catch nested dangerous tags like <scr<script>ipt>
  let prev = '';
  while (out !== prev) {
    prev = out;
    out = out.replace(pairedDropRe, '').replace(selfOrOpenDropRe, '');
  }

  // 3. Tokenize and rebuild only allowlisted tags and attributes
  return out.replace(/<\/?([a-zA-Z][a-zA-Z0-9-]*)(\s[^<>]*?)?\s*(\/?)>/g, (match, rawTag, rawAttrs = '', selfClose) => {
    const tag = String(rawTag).toLowerCase();
    const isClosing = match.startsWith('</');

    if (!ALLOWED_HTML_TAGS.has(tag)) {
      return '';
    }

    if (isClosing) {
      return VOID_TAGS.has(tag) ? '' : `</${tag}>`;
    }

    const allowedForTag = TAG_ALLOWED_ATTRS[tag];
    const safeAttrs: string[] = [];
    let isCheckbox = false;

    const attrRe = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let attrMatch: RegExpExecArray | null;
    while ((attrMatch = attrRe.exec(rawAttrs)) !== null) {
      const name = attrMatch[1].toLowerCase();
      const rawVal = attrMatch[2] ?? attrMatch[3] ?? attrMatch[4] ?? '';

      // Explicitly reject event handlers and inline style/code attributes
      if (name.startsWith('on') || name === 'style' || name === 'srcdoc' || name === 'formaction' || name === 'xlink:href') {
        continue;
      }

      if (!GLOBAL_ALLOWED_ATTRS.has(name) && !(allowedForTag && allowedForTag.has(name))) {
        continue;
      }

      if (tag === 'input') {
        if (name === 'type') {
          if (rawVal.toLowerCase() !== 'checkbox') return '';
          isCheckbox = true;
          safeAttrs.push('type="checkbox"');
          continue;
        }
        if (name === 'checked' || name === 'disabled') {
          safeAttrs.push(name);
          continue;
        }
        continue;
      }

      if (name === 'href' || name === 'src') {
        const classification = classifyUrl(rawVal);
        if (classification.type === 'unsafe') {
          continue;
        }
        safeAttrs.push(`${name}="${escapeHtml(rawVal.trim())}"`);
        continue;
      }

      if (name === 'target') {
        if (rawVal === '_blank') {
          safeAttrs.push('target="_blank"');
        }
        continue;
      }

      if (name === 'rel') {
        safeAttrs.push('rel="noopener noreferrer"');
        continue;
      }

      if (name === 'type' && tag === 'button') {
        safeAttrs.push('type="button"');
        continue;
      }

      if (name === 'data-pk-copy') {
        if (rawVal === 'true') safeAttrs.push('data-pk-copy="true"');
        continue;
      }

      // Already-escaped HTML entities from marked should not be double-escaped
      const normalizedVal = rawVal.replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      safeAttrs.push(`${name}="${normalizedVal}"`);
    }

    if (tag === 'a') {
      const hasTargetBlank = safeAttrs.includes('target="_blank"');
      const hasRel = safeAttrs.some((a) => a.startsWith('rel='));
      if (hasTargetBlank && !hasRel) {
        safeAttrs.push('rel="noopener noreferrer"');
      }
    }

    if (tag === 'input') {
      if (!isCheckbox) return '';
      if (!safeAttrs.includes('disabled')) safeAttrs.push('disabled');
      return `<input ${safeAttrs.join(' ')} />`;
    }

    const attrStr = safeAttrs.length > 0 ? ` ${safeAttrs.join(' ')}` : '';
    if (VOID_TAGS.has(tag)) {
      return `<${tag}${attrStr}${selfClose ? ' /' : ''} />`.replace(' / />', ' />');
    }
    return `<${tag}${attrStr}>`;
  });
}

export function renderMarkdownToHtml(markdown: string, baseSlug?: string, lang?: string): string {
  try {
    const renderer = createSecureRenderer(baseSlug, lang);
    const rawHtml = marked.parse(markdown, {
      renderer,
      gfm: true,
      breaks: false,
    }) as string;

    // Enhance tables with responsive overflow container using semantic design tokens
    const enhancedHtml = rawHtml
      .replace(/<table>/g, '<div class="pk-table-wrap"><table class="pk-table">')
      .replace(/<\/table>/g, '</table></div>');

    // Defense-in-depth allowlist sanitization before DOM rendering
    return sanitizeHtml(enhancedHtml);
  } catch (err) {
    console.error('Markdown rendering error:', err);
    return `<pre dir="ltr"><code>${escapeHtml(markdown)}</code></pre>`;
  }
}
