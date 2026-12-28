/**
 * Client-Side Search Engine for ParsiKit Documentation
 * Memoizes normalized text corpus per manifest reference to avoid re-running
 * Unicode normalization across 100+ docs on every keystroke.
 */

import { ALL_DOCS, type DocEntry } from '../data/docsManifest';
import { type AppLang } from './router';
import { cleanText } from './validation';
import { toEnglishDigits } from './persianNumber';

export interface SearchResult {
  doc: DocEntry;
  matchScore: number;
  snippet: string;
  matchedHeading?: string;
  matchedHeadingId?: string;
}

interface IndexedDoc {
  doc: DocEntry;
  normTitle: string;
  normSlug: string;
  normSummary: string;
  normHeadings: Array<{ norm: string; text: string; id: string }>;
  plainContent: string;
  normContent: string;
}

let cachedSourceRef: DocEntry[] | null = null;
let cachedSourceLen = -1;
let cachedIndex: IndexedDoc[] = [];

function normalizeQuery(q: string): string {
  const { cleaned } = cleanText(q);
  return toEnglishDigits(cleaned).toLowerCase().trim();
}

function stripMarkdownNoise(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*_`~|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getSearchIndex(): IndexedDoc[] {
  if (cachedSourceRef === ALL_DOCS && cachedSourceLen === ALL_DOCS.length) {
    return cachedIndex;
  }

  cachedIndex = ALL_DOCS.map((doc) => {
    const plainContent = stripMarkdownNoise(doc.content);
    return {
      doc,
      normTitle: normalizeQuery(doc.title),
      normSlug: doc.slug.toLowerCase(),
      normSummary: normalizeQuery(doc.summary),
      normHeadings: doc.headings.map((h) => ({
        norm: normalizeQuery(h.text),
        text: h.text,
        id: h.id,
      })),
      plainContent,
      normContent: normalizeQuery(plainContent),
    };
  });
  cachedSourceRef = ALL_DOCS;
  cachedSourceLen = ALL_DOCS.length;
  return cachedIndex;
}

function buildSnippet(plainContent: string, query: string, fallback: string): string {
  const normPlain = plainContent.toLowerCase();
  const idx = normPlain.indexOf(query.toLowerCase());
  if (idx === -1) return fallback;

  const start = Math.max(0, idx - 48);
  const end = Math.min(plainContent.length, idx + query.length + 96);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < plainContent.length ? '…' : '';
  return `${prefix}${plainContent.slice(start, end).trim()}${suffix}`;
}

/**
 * Authoritative searchable/browsable document filter for a given locale.
 * Non-English locales include English-only engineering docs so the displayed
 * count, sidebar listing, and search index always match identically.
 */
export function getSearchableDocsForLang(lang: AppLang): DocEntry[] {
  return ALL_DOCS.filter(
    (doc) => doc.lang === lang || (doc.category === 'development' && doc.lang === 'en')
  );
}

export function searchDocumentation(query: string, lang?: AppLang): SearchResult[] {
  const cleanQ = normalizeQuery(query);
  if (!cleanQ || cleanQ.length < 2) return [];

  const terms = cleanQ.split(/\s+/).filter((t) => t.length >= 2);
  const index = getSearchIndex();
  const allowedIds = lang ? new Set(getSearchableDocsForLang(lang).map((d) => d.id)) : null;
  const candidates = allowedIds ? index.filter((entry) => allowedIds.has(entry.doc.id)) : index;

  const results: SearchResult[] = [];

  for (const entry of candidates) {
    const { doc, normTitle, normSlug, normSummary, normHeadings, plainContent, normContent } = entry;

    let score = 0;
    let bestHeading: string | undefined;
    let bestHeadingId: string | undefined;

    // Slight preference for exact locale match over English-only engineering docs
    const isExactLang = !lang || doc.lang === lang;

    // Exact phrase title match
    if (normTitle === cleanQ) {
      score += 140;
    } else if (normTitle.includes(cleanQ)) {
      score += 100;
    } else {
      let titleTermsMatched = 0;
      for (const term of terms) {
        if (normTitle.includes(term)) titleTermsMatched++;
      }
      score += titleTermsMatched * 30;
    }

    // Slug match
    if (normSlug.includes(cleanQ)) {
      score += 45;
    } else {
      for (const term of terms) {
        if (normSlug.includes(term)) score += 15;
      }
    }

    // Heading match
    for (const h of normHeadings) {
      if (h.norm.includes(cleanQ)) {
        score += 55;
        if (!bestHeading) {
          bestHeading = h.text;
          bestHeadingId = h.id;
        }
      } else if (!bestHeading && terms.length > 1 && terms.every((t) => h.norm.includes(t))) {
        score += 35;
        bestHeading = h.text;
        bestHeadingId = h.id;
      }
    }

    // Summary match
    if (normSummary.includes(cleanQ)) {
      score += 28;
    } else if (terms.length > 1 && terms.every((t) => normSummary.includes(t))) {
      score += 18;
    }

    // Body content match (exact phrase or all terms present)
    const phraseMatch = normContent.includes(cleanQ);
    let bodyMatched = false;
    if (phraseMatch) {
      score += 18;
      bodyMatched = true;
    } else if (terms.length > 1 && terms.every((t) => normContent.includes(t))) {
      score += 10;
      bodyMatched = true;
    }

    if (score > 0) {
      if (isExactLang) score += 8;
      const snippet = bodyMatched
        ? buildSnippet(plainContent, phraseMatch ? cleanQ : terms[0], doc.summary)
        : doc.summary;

      results.push({
        doc,
        matchScore: score,
        snippet,
        matchedHeading: bestHeading,
        matchedHeadingId: bestHeadingId,
      });
    }
  }

  return results.sort((a, b) => b.matchScore - a.matchScore).slice(0, 12);
}
