/**
 * Path-Based Client Router for ParsiKit
 * Supports exactly four official languages:
 * - /fa (Persian - Iran)
 * - /en (English)
 * - /prs-af (Dari - Afghanistan)
 * - /tg (Tajik - Tajikistan)
 *
 * Implements strict migration/redirect handling for deprecated legacy /es/* URLs.
 */

import { type LangPrefix, SUPPORTED_LANG_PREFIXES, DEFAULT_LANG_PREFIX } from '../i18n/config';
import { ALL_DOCS, type DocEntry } from '../data/docsManifest';
import { getDeploymentBasePath } from '../config/site';

export type PageRoute = 'home' | 'docs' | 'playground' | 'architecture' | 'changelog' | 'not-found';
export type AppLang = LangPrefix;

export type DocResolutionStatus = 'exact' | 'fallback' | 'not-found';

export interface DocResolution {
  status: DocResolutionStatus;
  doc: DocEntry | null;
  requestedSlug: string;
  requestedLang: AppLang;
  resolvedLang?: AppLang;
  availableLangs: AppLang[];
  isDevelopmentOnly?: boolean;
}

export interface RouteState {
  lang: AppLang;
  route: PageRoute;
  docSlug?: string;
  isLegacyRedirect?: boolean;
  redirectTarget?: string;
  docResolution?: DocResolution;
  query?: string;
  hash?: string;
}

export const VALID_LANGS: AppLang[] = [...SUPPORTED_LANG_PREFIXES];

function readSavedLang(): AppLang {
  if (typeof window === 'undefined') return DEFAULT_LANG_PREFIX;
  try {
    const saved = window.localStorage.getItem('parsikit_lang') as AppLang | null;
    if (saved && VALID_LANGS.includes(saved)) return saved;
  } catch {
    // Restricted storage environment (e.g. sandboxed iframe or private mode)
  }
  return DEFAULT_LANG_PREFIX;
}

/**
 * Resolves document existence semantics:
 * - 'exact': Document exists in the requested locale
 * - 'fallback': Document exists only in another locale (e.g. English development docs)
 * - 'not-found': Document does not exist in any locale
 */
export function resolveDocument(requestedLang: AppLang, rawSlug: string): DocResolution {
  const cleanSlug = rawSlug.replace(/^\/+|\/+$/g, '').replace(/\.md$/, '') || 'index';

  // 1. Exact match in requested language
  const exactDoc = ALL_DOCS.find((d) => d.lang === requestedLang && d.slug === cleanSlug);
  if (exactDoc) {
    const availableLangs = ALL_DOCS.filter((d) => d.slug === cleanSlug).map((d) => d.lang);
    return {
      status: 'exact',
      doc: exactDoc,
      requestedSlug: cleanSlug,
      requestedLang,
      resolvedLang: requestedLang,
      availableLangs,
      isDevelopmentOnly: exactDoc.category === 'development',
    };
  }

  // 2. Check if doc exists in any other language
  const allMatchesForSlug = ALL_DOCS.filter((d) => d.slug === cleanSlug);
  if (allMatchesForSlug.length > 0) {
    const availableLangs = allMatchesForSlug.map((d) => d.lang);
    const fallbackDoc = allMatchesForSlug.find((d) => d.lang === 'en') || allMatchesForSlug[0];
    return {
      status: 'fallback',
      doc: fallbackDoc,
      requestedSlug: cleanSlug,
      requestedLang,
      resolvedLang: fallbackDoc.lang,
      availableLangs,
      isDevelopmentOnly: fallbackDoc.category === 'development',
    };
  }

  // 3. Document does not exist in any locale
  return {
    status: 'not-found',
    doc: null,
    requestedSlug: cleanSlug,
    requestedLang,
    availableLangs: [],
    isDevelopmentOnly: false,
  };
}

/**
 * Checks if a pathname is a deprecated Spanish URL and returns the migrated URL.
 */
export function checkLegacyRedirect(pathname: string, overrideBasePath?: string): string | null {
  const deploymentBase = overrideBasePath !== undefined ? overrideBasePath : getDeploymentBasePath();
  let cleanPathname = pathname;
  if (deploymentBase && (cleanPathname === deploymentBase || cleanPathname.startsWith(`${deploymentBase}/`))) {
    cleanPathname = cleanPathname.slice(deploymentBase.length) || '/';
  }

  const pathWithoutQuery = cleanPathname.split(/[?#]/)[0];
  const cleanPath = pathWithoutQuery.replace(/^\/|\/$/g, '');
  if (cleanPath === 'es') {
    return '/en';
  }
  if (cleanPath.startsWith('es/')) {
    const afterEs = cleanPath.slice(3);
    return `/en/${afterEs}`;
  }
  return null;
}

export function parseRoutePath(rawInput: string, overrideBasePath?: string): RouteState {
  const hashIdx = rawInput.indexOf('#');
  const pathAndQuery = hashIdx !== -1 ? rawInput.slice(0, hashIdx) : rawInput;
  const hash = hashIdx !== -1 ? rawInput.slice(hashIdx + 1) : undefined;

  const queryIdx = pathAndQuery.indexOf('?');
  const pathname = queryIdx !== -1 ? pathAndQuery.slice(0, queryIdx) : pathAndQuery;
  const query = queryIdx !== -1 ? pathAndQuery.slice(queryIdx + 1) : undefined;

  const deploymentBase = overrideBasePath !== undefined ? overrideBasePath : getDeploymentBasePath();
  let normalizedPathname = pathname;
  if (deploymentBase && (normalizedPathname === deploymentBase || normalizedPathname.startsWith(`${deploymentBase}/`))) {
    normalizedPathname = normalizedPathname.slice(deploymentBase.length) || '/';
  }
  if (normalizedPathname === '/parsikit-website' || normalizedPathname.startsWith('/parsikit-website/')) {
    normalizedPathname = normalizedPathname.slice('/parsikit-website'.length) || '/';
  }

  const legacyTarget = checkLegacyRedirect(normalizedPathname, '');
  if (legacyTarget) {
    const suffix = `${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`;
    const migratedState = parseRoutePath(`${legacyTarget}${suffix}`, '');
    return {
      ...migratedState,
      isLegacyRedirect: true,
      redirectTarget: `${legacyTarget}${suffix}`,
      query,
      hash,
    };
  }

  const path = normalizedPathname.replace(/^\/|\/$/g, '');
  if (!path) {
    return { lang: DEFAULT_LANG_PREFIX, route: 'home', query, hash };
  }

  const segments = path.split('/');
  const first = segments[0];

  // Case 1: First segment is one of the 4 supported languages
  if (VALID_LANGS.includes(first as AppLang)) {
    const lang = first as AppLang;
    const remaining = segments.slice(1);

    if (remaining.length === 0) {
      return { lang, route: 'home', query, hash };
    }

    const section = remaining[0];
    if (section === 'playground') {
      return remaining.length > 1
        ? { lang, route: 'not-found', query, hash }
        : { lang, route: 'playground', query, hash };
    }
    if (section === 'architecture') {
      return remaining.length > 1
        ? { lang, route: 'not-found', query, hash }
        : { lang, route: 'architecture', query, hash };
    }
    if (section === 'changelog') {
      return remaining.length > 1
        ? { lang, route: 'not-found', query, hash }
        : { lang, route: 'changelog', query, hash };
    }
    if (section === 'docs') {
      const slug = remaining.slice(1).join('/') || 'index';
      const resolution = resolveDocument(lang, slug);
      if (resolution.status === 'not-found') {
        return { lang, route: 'not-found', docSlug: slug, docResolution: resolution, query, hash };
      }
      return { lang, route: 'docs', docSlug: slug, docResolution: resolution, query, hash };
    }
    if (section === '404') {
      return { lang, route: 'not-found', query, hash };
    }

    return { lang, route: 'not-found', query, hash };
  }

  // Case 2: First segment is NOT a supported language
  const defaultLang = DEFAULT_LANG_PREFIX;
  if (first === 'playground') {
    return segments.length > 1
      ? { lang: defaultLang, route: 'not-found', query, hash }
      : { lang: defaultLang, route: 'playground', query, hash };
  }
  if (first === 'architecture') {
    return segments.length > 1
      ? { lang: defaultLang, route: 'not-found', query, hash }
      : { lang: defaultLang, route: 'architecture', query, hash };
  }
  if (first === 'changelog') {
    return segments.length > 1
      ? { lang: defaultLang, route: 'not-found', query, hash }
      : { lang: defaultLang, route: 'changelog', query, hash };
  }
  if (first === 'docs') {
    const slug = segments.slice(1).join('/') || 'index';
    const resolution = resolveDocument(defaultLang, slug);
    if (resolution.status === 'not-found') {
      return { lang: defaultLang, route: 'not-found', docSlug: slug, docResolution: resolution, query, hash };
    }
    return { lang: defaultLang, route: 'docs', docSlug: slug, docResolution: resolution, query, hash };
  }
  if (first === '404') {
    return { lang: defaultLang, route: 'not-found', query, hash };
  }

  return { lang: defaultLang, route: 'not-found', query, hash };
}

export function parseCurrentUrl(): RouteState {
  if (typeof window === 'undefined') {
    return { lang: DEFAULT_LANG_PREFIX, route: 'home' };
  }

  const fullUrl = window.location.pathname + window.location.search + window.location.hash;

  // 1. Check legacy hash routes (preserving saved locale when possible)
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash) {
    const preferredLang = readSavedLang();
    if (hash === 'playground') return { lang: preferredLang, route: 'playground' };
    if (hash === 'architecture') return { lang: preferredLang, route: 'architecture' };
    if (hash === 'changelog') return { lang: preferredLang, route: 'changelog' };
    if (hash.startsWith('docs/')) {
      const slug = hash.replace(/^docs\//, '');
      const resolution = resolveDocument(preferredLang, slug);
      if (resolution.status === 'not-found') {
        return { lang: preferredLang, route: 'not-found', docSlug: slug, docResolution: resolution };
      }
      return { lang: preferredLang, route: 'docs', docSlug: slug, docResolution: resolution };
    }
  }

  // 2. Check legacy Spanish redirect and update browser history cleanly
  const deploymentBase = getDeploymentBasePath();
  const effectiveBase =
    deploymentBase || (window.location.pathname.startsWith('/parsikit-website') ? '/parsikit-website' : '');
  const legacyTarget = checkLegacyRedirect(window.location.pathname, effectiveBase);
  if (legacyTarget) {
    const finalTarget = `${effectiveBase}${legacyTarget}${window.location.search}${window.location.hash}`;
    window.history.replaceState(null, '', finalTarget);
    return parseRoutePath(legacyTarget + window.location.search + window.location.hash, '');
  }

  // 3. Parse pathname
  let cleanPath = window.location.pathname;
  if (effectiveBase && (cleanPath === effectiveBase || cleanPath.startsWith(`${effectiveBase}/`))) {
    cleanPath = cleanPath.slice(effectiveBase.length) || '/';
  }
  const path = cleanPath.replace(/^\/|\/$/g, '');
  if (!path) {
    return { lang: readSavedLang(), route: 'home' };
  }

  return parseRoutePath(fullUrl, effectiveBase || undefined);
}

export function buildRoutePath(
  lang: AppLang,
  route: PageRoute,
  docSlug?: string,
  options?: { query?: string; hash?: string }
): string {
  let basePath = `/${lang}`;
  if (route === 'docs') {
    const cleanSlug = docSlug || 'index';
    basePath = `/${lang}/docs/${cleanSlug}`;
  } else if (route === 'not-found') {
    basePath = `/${lang}/404`;
  } else if (route !== 'home') {
    basePath = `/${lang}/${route}`;
  }

  const queryPart = options?.query ? `?${options.query.replace(/^\?/, '')}` : '';
  const hashPart = options?.hash ? `#${options.hash.replace(/^#/, '')}` : '';

  return `${basePath}${queryPart}${hashPart}`;
}
