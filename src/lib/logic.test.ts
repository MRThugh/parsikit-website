import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import crypto from 'node:crypto';
import {
  toPersianDigits,
  toEnglishDigits,
  numberToWords,
  rialToToman,
  tomanToRial,
} from './persianNumber';
import {
  isValidNationalCode,
  isValidCardNumber,
  detectBank,
  detectMobileOperator,
  maskCard,
  maskMobile,
  maskNationalCode,
  cleanText,
} from './validation';
import {
  isJalaliLeap,
  gregorianToJalali,
  jalaliToGregorian,
} from './jalali';
import { searchDocumentation, getSearchableDocsForLang } from './search';
import { buildWebManifest } from './manifest';
import { parseRoutePath, buildRoutePath, checkLegacyRedirect, VALID_LANGS } from './router';
import { copyTextToClipboard } from './clipboard';
import { getSearchShortcutLabel } from './motion';
import { SEMANTIC_PALETTES } from '../styles/designTokens';
import { computePageMetadata, BASE_SITE_URL, GOOGLE_SITE_VERIFICATION_TOKEN } from './seo';
import { ALL_DOCS } from '../data/docsManifest';
import { REPO_METADATA } from '../data/repoMetadata';
import { RELEASES_DATA } from '../data/changelogData';
import { parsePyprojectData } from '../../scripts/build-docs-manifest';
import { renderMarkdownToHtml } from '../../scripts/render-markdown';
import {
  mapUpstreamPath,
  normalizeVersionTag,
  computeDocParity,
  validateStagedRepoData,
  promoteStagedDir,
  downloadWithConcurrency,
  MANAGED_MANIFEST_FILENAME,
} from '../../scripts/sync-upstream';
import {
  escapeHtml,
  sanitizeHtml,
  isDangerousScheme,
  isSafeUrl,
  classifyUrl,
  resolveRelativeDocLink,
} from './markdown';
import { LOCALES, SUPPORTED_LANG_PREFIXES, DEFAULT_LANG_PREFIX } from '../i18n/config';
import { TRANSLATIONS } from '../i18n/translations';

test('persianNumber: digit translations', () => {
  assert.equal(toPersianDigits('12345'), '۱۲۳۴۵');
  assert.equal(toEnglishDigits('۱۲۳۴۵'), '12345');
  assert.equal(toEnglishDigits('١٢٣٤٥'), '12345');
});

test('persianNumber: number to words', () => {
  assert.equal(numberToWords(0), 'صفر');
  assert.equal(numberToWords(15), 'پانزده');
  assert.equal(numberToWords(100), 'صد');
  assert.equal(numberToWords(1000), 'یک هزار');
  assert.equal(numberToWords(3500000), 'سه میلیون و پانصد هزار');
  assert.equal(numberToWords(12450000), 'دوازده میلیون و چهارصد و پنجاه هزار');
});

test('persianNumber: rial and toman conversions', () => {
  assert.equal(rialToToman(10000), 1000);
  assert.equal(tomanToRial(1000), 10000);
});

test('validation: Iranian & domestic identity modulo 11 algorithm', () => {
  // Known valid national codes from ParsiKit documentation
  assert.equal(isValidNationalCode('0010123458'), true);
  assert.equal(isValidNationalCode('0010350829'), true);

  // Repeating identical digits are strictly invalid
  assert.equal(isValidNationalCode('1111111111'), false);
  assert.equal(isValidNationalCode('0000000000'), false);

  // Invalid length or checksum
  assert.equal(isValidNationalCode('1234567890'), false);
  assert.equal(isValidNationalCode('123'), false);
});

test('validation: Bank card Luhn algorithm and bank detection', () => {
  assert.equal(isValidCardNumber('6037991122334455'), true);
  assert.equal(isValidCardNumber('6037991122334450'), false);

  const bank = detectBank('6037991122334455');
  assert.ok(bank);
  assert.equal(bank.nameFa, 'بانک ملی ایران');

  const mellat = detectBank('6104331234567890');
  assert.ok(mellat);
  assert.equal(mellat.nameFa, 'بانک ملت');
});

test('validation: Mobile operator and masking', () => {
  const mci = detectMobileOperator('09123456789');
  assert.ok(mci);
  assert.equal(mci.nameEn, 'Hamrah-e Aval (MCI)');

  const irancell = detectMobileOperator('09351234567');
  assert.ok(irancell);
  assert.equal(irancell.nameEn, 'MTN Irancell');

  assert.equal(maskCard('6037997123456789'), '6037-99**-****-6789');
  assert.equal(maskMobile('09123456789'), '0912***6789');
  assert.equal(maskNationalCode('0010350829'), '001***0829');
});

test('validation: text cleansing and ZWNJ handling', () => {
  const res = cleanText('می خواهم كتاب ها را باز كنم');
  assert.ok(res.cleaned.includes('می‌خواهم'));
  assert.ok(res.cleaned.includes('کتاب'));
  assert.ok(res.cleaned.includes('کتاب‌'));
  assert.ok(!res.cleaned.includes('ك'));
});

test('jalali: leap year calculations and Gregorian conversion', () => {
  assert.equal(isJalaliLeap(1399), true);
  assert.equal(isJalaliLeap(1400), false);
  assert.equal(isJalaliLeap(1403), true);
  assert.equal(isJalaliLeap(1404), false);

  // Conversion roundtrip: 2026-10-21 -> 1405-07-29
  const j = gregorianToJalali(2026, 10, 21);
  assert.equal(j.jy, 1405);
  assert.equal(j.jm, 7);
  assert.equal(j.jd, 29);

  const g = jalaliToGregorian(j.jy, j.jm, j.jd);
  assert.equal(g.gy, 2026);
  assert.equal(g.gm, 10);
  assert.equal(g.gd, 21);
});

test('i18n: exactly four languages configured with correct metadata', () => {
  assert.equal(SUPPORTED_LANG_PREFIXES.length, 4);
  assert.deepEqual(SUPPORTED_LANG_PREFIXES, ['fa', 'en', 'prs-af', 'tg']);
  assert.equal(DEFAULT_LANG_PREFIX, 'en');

  // Verify locales
  assert.equal(LOCALES.fa.locale, 'fa-IR');
  assert.equal(LOCALES.fa.direction, 'rtl');
  assert.equal(LOCALES.en.locale, 'en');
  assert.equal(LOCALES.en.direction, 'ltr');
  assert.equal(LOCALES['prs-af'].locale, 'prs-AF');
  assert.equal(LOCALES['prs-af'].direction, 'rtl');
  assert.equal(LOCALES.tg.locale, 'tg-TJ');
  assert.equal(LOCALES.tg.direction, 'ltr');
});

test('i18n: translation dictionaries are complete and strongly typed', () => {
  for (const lang of SUPPORTED_LANG_PREFIXES) {
    const dict = TRANSLATIONS[lang];
    assert.ok(dict, `Missing dictionary for ${lang}`);
    assert.ok(dict.nav.home);
    assert.ok(dict.nav.docs);
    assert.ok(dict.nav.playground);
    assert.ok(dict.nav.architecture);
    assert.ok(dict.nav.changelog);
    assert.ok(dict.hero.headlineHighlight);
    assert.ok(dict.hero.description);
    assert.ok(dict.playground.title);
    assert.ok(dict.footer.copyright);
  }
});

test('router: 4-language URL routing and parsing', () => {
  const parsedFa = parseRoutePath('/fa/docs/installation');
  assert.equal(parsedFa.lang, 'fa');
  assert.equal(parsedFa.route, 'docs');
  assert.equal(parsedFa.docSlug, 'installation');

  const parsedEn = parseRoutePath('/en/playground');
  assert.equal(parsedEn.lang, 'en');
  assert.equal(parsedEn.route, 'playground');

  const parsedPrs = parseRoutePath('/prs-af/docs/quickstart');
  assert.equal(parsedPrs.lang, 'prs-af');
  assert.equal(parsedPrs.route, 'docs');
  assert.equal(parsedPrs.docSlug, 'quickstart');

  const parsedTg = parseRoutePath('/tg/architecture');
  assert.equal(parsedTg.lang, 'tg');
  assert.equal(parsedTg.route, 'architecture');

  assert.equal(buildRoutePath('prs-af', 'docs', 'installation'), '/prs-af/docs/installation');
  assert.equal(buildRoutePath('tg', 'playground'), '/tg/playground');
});

test('router: deprecated Spanish URLs cleanly migrated to English', () => {
  assert.equal(checkLegacyRedirect('/es'), '/en');
  assert.equal(checkLegacyRedirect('/es/playground'), '/en/playground');
  assert.equal(checkLegacyRedirect('/es/docs/installation'), '/en/docs/installation');
  assert.equal(checkLegacyRedirect('/en/playground'), null);

  const parsedLegacy = parseRoutePath('/es/docs/quickstart');
  assert.equal(parsedLegacy.lang, 'en');
  assert.equal(parsedLegacy.route, 'docs');
  assert.equal(parsedLegacy.docSlug, 'quickstart');
  assert.equal(parsedLegacy.isLegacyRedirect, true);
  assert.equal(parsedLegacy.redirectTarget, '/en/docs/quickstart');
});

test('seo: 4-language metadata and reciprocal hreflang alternate URL generation', () => {
  // 1. Without verified origin: no misleading canonicals or alternates
  const unconfiguredMeta = computePageMetadata('en', 'home', null);
  assert.ok(unconfiguredMeta.title.includes('ParsiKit'));
  assert.equal(unconfiguredMeta.canonicalUrl, undefined);
  assert.equal(unconfiguredMeta.alternateEnUrl, undefined);

  // 2. With verified origin: generates verified canonical and hreflang URLs
  const testOrigin = 'https://verified-site.example.org';
  const homeMetaEn = computePageMetadata('en', 'home', null, testOrigin);
  assert.ok(homeMetaEn.title.includes('ParsiKit'));
  assert.equal(homeMetaEn.canonicalUrl, `${testOrigin}/en`);
  assert.equal(homeMetaEn.alternateEnUrl, `${testOrigin}/en`);
  assert.equal(homeMetaEn.alternateFaUrl, `${testOrigin}/fa`);
  assert.equal(homeMetaEn.alternatePrsUrl, `${testOrigin}/prs-af`);
  assert.equal(homeMetaEn.alternateTgUrl, `${testOrigin}/tg`);
  assert.equal(homeMetaEn.alternateXDefaultUrl, `${testOrigin}/en`);

  const homeMetaTg = computePageMetadata('tg', 'home', null, testOrigin);
  assert.ok(homeMetaTg.title.includes('ParsiKit'));
  assert.equal(homeMetaTg.canonicalUrl, `${testOrigin}/tg`);

  const doc = ALL_DOCS.find((d: any) => d.slug === 'installation' && d.lang === 'prs-af');
  if (doc) {
    const docMeta = computePageMetadata('prs-af', 'docs', doc, testOrigin);
    assert.equal(docMeta.schemaType, 'TechArticle');
    assert.ok(docMeta.canonicalUrl?.includes('/prs-af/docs/installation'));
    assert.equal(docMeta.googleSiteVerification, undefined, 'Docs pages must not have googleSiteVerification');
  }

  // 3. Google Site Verification token: strictly on home route only
  assert.equal(unconfiguredMeta.googleSiteVerification, GOOGLE_SITE_VERIFICATION_TOKEN);
  assert.equal(homeMetaEn.googleSiteVerification, GOOGLE_SITE_VERIFICATION_TOKEN);
  assert.equal(homeMetaTg.googleSiteVerification, GOOGLE_SITE_VERIFICATION_TOKEN);

  const playgroundMeta = computePageMetadata('en', 'playground', null);
  assert.equal(playgroundMeta.googleSiteVerification, undefined);

  const archMeta = computePageMetadata('en', 'architecture', null);
  assert.equal(archMeta.googleSiteVerification, undefined);

  const changelogMeta = computePageMetadata('en', 'changelog', null);
  assert.equal(changelogMeta.googleSiteVerification, undefined);
});

test('search: documentation queries across multilingual datasets', () => {
  const enResults = searchDocumentation('national code', 'en');
  assert.ok(enResults.length > 0);

  const faResults = searchDocumentation('کد ملی', 'fa');
  assert.ok(faResults.length > 0);

  const prsResults = searchDocumentation('تذکره', 'prs-af');
  assert.ok(prsResults.length > 0);

  const tgResults = searchDocumentation('насб', 'tg');
  assert.ok(tgResults.length > 0);
});

test('repoMetadata & TOML parsing: smol-toml verified extraction', () => {
  const tomlData = parsePyprojectData();
  assert.equal(tomlData.name, 'parsikit');
  assert.equal(tomlData.version, '3.3.4');
  assert.equal(tomlData.author, 'Ali Kamrani');
  assert.equal(tomlData.license, 'MIT');
  assert.equal(tomlData.pythonRequirement, '>=3.10');

  assert.equal(REPO_METADATA.author, 'Ali Kamrani');
  assert.equal(REPO_METADATA.name, 'parsikit');
  assert.equal(REPO_METADATA.license, 'MIT');
  assert.equal(REPO_METADATA.version, '3.3.4');
  assert.equal(REPO_METADATA.totalDocs, 113);
});

test('markdown pipeline: marked renders headings with IDs and escapes untrusted HTML', () => {
  const md = '# Сарлавҳаи асосӣ\n\n## Бахши дуюм\n\n```python\nprint("hello")\n```';
  const html = renderMarkdownToHtml(md);
  assert.ok(html.includes('<h1 id='));
  assert.ok(html.includes('<h2 id='));
  assert.ok(html.includes('<pre') && html.includes('<code'));
  assert.ok(html.includes('print('));
});

test('docs parity: exactly 25 docs in all 4 languages (100 localized + 13 dev = 113 total)', () => {
  const faDocs = ALL_DOCS.filter((d: any) => d.lang === 'fa');
  const enDocs = ALL_DOCS.filter((d: any) => d.lang === 'en' && d.category !== 'development');
  const prsDocs = ALL_DOCS.filter((d: any) => d.lang === 'prs-af');
  const tgDocs = ALL_DOCS.filter((d: any) => d.lang === 'tg');
  const devDocs = ALL_DOCS.filter((d: any) => d.category === 'development');

  assert.equal(faDocs.length, 25, 'Fa docs must be 25');
  assert.equal(enDocs.length, 25, 'En docs must be 25');
  assert.equal(prsDocs.length, 25, 'Prs docs must be 25');
  assert.equal(tgDocs.length, 25, 'Tg docs must be 25');
  assert.equal(devDocs.length, 13, 'Dev docs must be 13');
  assert.equal(ALL_DOCS.length, 113, 'Total docs must be 113');

  // Verify v3.3.4 new & previously missing slugs exist in all 4 languages
  const requiredSlugs = [
    'api/calendar',
    'api/extraction',
    'tutorials/calendar',
    'api/dev_and_gui',
    'api/reshaper',
    'guides/web_backends',
    'guides/gui_integration',
    'tutorials/models',
  ];

  for (const slug of requiredSlugs) {
    assert.ok(faDocs.some((d: any) => d.slug === slug), `fa missing ${slug}`);
    assert.ok(enDocs.some((d: any) => d.slug === slug), `en missing ${slug}`);
    assert.ok(prsDocs.some((d: any) => d.slug === slug), `prs-af missing ${slug}`);
    assert.ok(tgDocs.some((d: any) => d.slug === slug), `tg missing ${slug}`);
  }
});

test('seo: English-only development docs do not emit nonexistent alternate links', () => {
  const devDoc = ALL_DOCS.find((d: any) => d.slug === 'development/architecture');
  assert.ok(devDoc);
  const testOrigin = 'https://verified-site.example.org';
  const meta = computePageMetadata('en', 'docs', devDoc, testOrigin);
  assert.equal(meta.alternateEnUrl, `${testOrigin}/en/docs/development/architecture`);
  assert.equal(meta.alternateFaUrl, undefined);
  assert.equal(meta.alternatePrsUrl, undefined);
  assert.equal(meta.alternateTgUrl, undefined);
});

test('markdown security: strict allowlist, mixed-case schemes, and obfuscated protocol blocking', () => {
  // 1. Basic escaping
  assert.equal(escapeHtml('<script>alert("xss")</script>'), '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;');

  // 2. Dangerous scheme detection
  assert.equal(isSafeUrl('javascript:alert(1)'), false);
  assert.equal(classifyUrl('javascript:alert(1)').type, 'unsafe');
  assert.equal(isSafeUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeUrl('vbscript:msgbox(1)'), false);
  assert.equal(isSafeUrl('file:///etc/passwd'), false);
  assert.equal(isSafeUrl('blob:https://example.com/uuid'), false);

  // 3. Mixed-case and uppercase scheme handling for valid external links
  assert.equal(isSafeUrl('https://example.com'), true);
  assert.equal(classifyUrl('https://example.com').type, 'external');
  assert.equal(isSafeUrl('HTTPS://example.com'), true);
  assert.equal(classifyUrl('HTTPS://example.com').type, 'external');
  assert.equal(isSafeUrl('HtTpS://example.com/path?q=1#section'), true);
  assert.equal(classifyUrl('HtTpS://example.com/path?q=1#section').type, 'external');
  assert.equal(isSafeUrl('http://example.com'), true);
  assert.equal(classifyUrl('http://example.com').type, 'external');
  assert.equal(isSafeUrl('HTTP://example.com'), true);
  assert.equal(classifyUrl('HTTP://example.com').type, 'external');
  assert.equal(isSafeUrl('mailto:test@example.com'), true);
  assert.equal(classifyUrl('mailto:test@example.com').type, 'external');

  // 4. In-page anchors and relative links
  assert.equal(isSafeUrl('#section'), true);
  assert.equal(classifyUrl('#section').type, 'anchor');
  assert.equal(isSafeUrl('../guide.md?mode=basic#setup'), true);
  assert.equal(classifyUrl('../guide.md?mode=basic#setup').type, 'internal');

  // 5. Mixed-case dangerous schemes (must be blocked)
  assert.equal(isSafeUrl('JaVaScRiPt:alert(1)'), false);
  assert.equal(classifyUrl('JaVaScRiPt:alert(1)').type, 'unsafe');
  assert.equal(isSafeUrl('vBsCrIpT:msgbox(1)'), false);

  // 6. Protocol-relative URLs (//example.com) policy: rejected as unsafe
  assert.equal(isSafeUrl('//example.com'), false);
  assert.equal(classifyUrl('//example.com').type, 'unsafe');
  assert.equal(isSafeUrl('//evil.com/phish'), false);

  // 7. Entity and percent-encoding obfuscation
  assert.equal(isSafeUrl('jav&#x61;script:alert(1)'), false);
  assert.equal(isSafeUrl('&#106;avascript:alert(1)'), false);
  assert.equal(isSafeUrl('%6a%61%76%61%73%63%72%69%70%74:alert(1)'), false);

  // 8. Leading and embedded ASCII control characters
  assert.equal(isSafeUrl('\u0000https://example.com'), false);
  assert.equal(isSafeUrl('http\u0000s://example.com'), false);
  assert.equal(isSafeUrl('   javascript:alert(1)'), false);
  assert.equal(isSafeUrl('\u0000javascript:alert(1)'), false);
  assert.equal(isSafeUrl('\x01javascript:alert(1)'), false);

  // 9. Malformed URLs and unsupported schemes
  assert.equal(isSafeUrl('ftp://example.com/file'), false);
  assert.equal(isSafeUrl('unknown-scheme://test'), false);

  // 10. Actual rendered HTML assertions for all required link types
  // Mixed-case HTTPS link -> external with rel="noopener noreferrer" and target="_blank"
  const upperHttpsHtml = renderMarkdownToHtml('[Example](HTTPS://example.com)');
  assert.ok(upperHttpsHtml.includes('href="HTTPS://example.com"'));
  assert.ok(upperHttpsHtml.includes('rel="noopener noreferrer"'));
  assert.ok(upperHttpsHtml.includes('target="_blank"'));

  const mixedHttpsHtml = renderMarkdownToHtml('[Example](HtTpS://example.com/path?q=1#section)');
  assert.ok(mixedHttpsHtml.includes('href="HtTpS://example.com/path?q=1#section"'));
  assert.ok(mixedHttpsHtml.includes('rel="noopener noreferrer"'));
  assert.ok(mixedHttpsHtml.includes('target="_blank"'));

  const upperHttpHtml = renderMarkdownToHtml('[Example](HTTP://example.com)');
  assert.ok(upperHttpHtml.includes('href="HTTP://example.com"'));
  assert.ok(upperHttpHtml.includes('rel="noopener noreferrer"'));
  assert.ok(upperHttpHtml.includes('target="_blank"'));

  const mailtoHtml = renderMarkdownToHtml('[Contact](mailto:test@example.com)');
  assert.ok(mailtoHtml.includes('href="mailto:test@example.com"'));
  assert.ok(mailtoHtml.includes('rel="noopener noreferrer"'));

  const anchorHtml = renderMarkdownToHtml('[Section](#section)');
  assert.ok(anchorHtml.includes('href="#section"'));
  assert.ok(!anchorHtml.includes('target="_blank"'));

  const protocolRelativeHtml = renderMarkdownToHtml('[ProtoRel](//example.com)');
  assert.ok(protocolRelativeHtml.includes('[unsafe link blocked]'));
  assert.ok(!protocolRelativeHtml.includes('href="//example.com"'));

  const xssLink = renderMarkdownToHtml('[malicious](javascript:alert(1))');
  assert.ok(xssLink.includes('[unsafe link blocked]'));
  assert.ok(!xssLink.includes('href="javascript:'));

  const mixedXss = renderMarkdownToHtml('[malicious](JaVaScRiPt:alert(1))');
  assert.ok(mixedXss.includes('[unsafe link blocked]'));

  const obfuscatedXss = renderMarkdownToHtml('[malicious](jav&#x61;script:alert(1))');
  assert.ok(obfuscatedXss.includes('[unsafe link blocked]'));

  const entityControlXss = renderMarkdownToHtml('[malicious](java&#x09;script:alert(1))');
  assert.ok(entityControlXss.includes('[unsafe link blocked]'));
  assert.ok(!entityControlXss.includes('href="'));

  const embeddedControlXss = renderMarkdownToHtml('[malicious](jav\x00ascript:alert(1))');
  assert.ok(!embeddedControlXss.includes('<a '));
  assert.ok(!embeddedControlXss.includes('href="'));

  const maliciousImg = renderMarkdownToHtml('![bad image](javascript:alert(1))');
  assert.ok(maliciousImg.includes('[unsafe image blocked]'));

  const rawHtmlScript = renderMarkdownToHtml('<script>alert("pwn")</script>');
  assert.ok(!rawHtmlScript.includes('<script>'));
  assert.ok(rawHtmlScript.includes('&lt;script&gt;'));

  const rawHtmlEvent = renderMarkdownToHtml('<img src="x" onerror="alert(1)">');
  assert.ok(!rawHtmlEvent.includes('<img src="x" onerror="alert(1)">'));
  assert.ok(rawHtmlEvent.includes('&lt;img'));

  // 11. Legitimate HTML inside code block and inline code remains safe and readable
  const codeBlockHtml = renderMarkdownToHtml('```html\n<div class="sample">Hello World</div>\n```');
  assert.ok(codeBlockHtml.includes('&lt;div class=&quot;sample&quot;&gt;Hello World&lt;/div&gt;'));
  assert.ok(codeBlockHtml.includes('<pre dir="ltr"'));

  const inlineCodeHtml = renderMarkdownToHtml('Use `<span class="badge">` in HTML');
  assert.ok(inlineCodeHtml.includes('&lt;span class=&quot;badge&quot;&gt;'));
});

test('markdown links: directory-relative link resolution with query, fragment & traversal protection', () => {
  // Case: text.md and ./text.md from api/index
  assert.equal(resolveRelativeDocLink('api/index', 'text.md'), 'api/text');
  assert.equal(resolveRelativeDocLink('api/index', './text.md'), 'api/text');
  assert.equal(resolveRelativeDocLink('api/index', 'text.md', 'en'), '/en/docs/api/text');
  assert.equal(resolveRelativeDocLink('api/index', './text.md', 'fa'), '/fa/docs/api/text');

  // Case: ../guide.md from api/index
  assert.equal(resolveRelativeDocLink('api/index', '../guide.md'), 'guide');
  assert.equal(resolveRelativeDocLink('api/index', '../guide.md', 'prs-af'), '/prs-af/docs/guide');

  // Case: ../guide.md?mode=basic
  assert.equal(resolveRelativeDocLink('api/index', '../guide.md?mode=basic'), 'guide?mode=basic');
  assert.equal(resolveRelativeDocLink('api/index', '../guide.md?mode=basic', 'tg'), '/tg/docs/guide?mode=basic');

  // Case: ../guide.md#setup
  assert.equal(resolveRelativeDocLink('api/index', '../guide.md#setup'), 'guide#setup');
  assert.equal(resolveRelativeDocLink('api/index', '../guide.md#setup', 'en'), '/en/docs/guide#setup');

  // Case: ../guide.md?mode=basic#setup
  assert.equal(resolveRelativeDocLink('api/index', '../guide.md?mode=basic#setup'), 'guide?mode=basic#setup');
  assert.equal(resolveRelativeDocLink('api/index', '../guide.md?mode=basic#setup', 'fa'), '/fa/docs/guide?mode=basic#setup');

  // Case: deeply nested relative link (e.g. from tutorials/advanced/topic, ../../api/validators.md)
  assert.equal(resolveRelativeDocLink('tutorials/advanced/topic', '../../api/validators.md'), 'api/validators');
  assert.equal(resolveRelativeDocLink('tutorials/advanced/topic', '../../api/validators.md', 'en'), '/en/docs/api/validators');

  // Case: root-relative documentation link
  assert.equal(resolveRelativeDocLink('api/index', '/docs/installation'), 'installation');
  assert.equal(resolveRelativeDocLink('api/index', '/fa/docs/installation', 'fa'), '/fa/docs/installation');

  // Case: external HTTPS URL is preserved
  assert.equal(resolveRelativeDocLink('api/index', 'https://example.com/docs'), 'https://example.com/docs');

  // Case: missing destination document still resolves to intended target route
  assert.equal(resolveRelativeDocLink('api/index', 'missing-destination.md', 'en'), '/en/docs/api/missing-destination');

  // Case: traversal attempt outside the allowed documentation root is rejected (returns null)
  assert.equal(resolveRelativeDocLink('api/index', '../../../etc/passwd'), null);
  assert.equal(resolveRelativeDocLink('index', '../outside.md'), null);
  assert.equal(resolveRelativeDocLink('index', '../../escape.md', 'en'), null);

  // Render check with query and hash
  const renderedWithQuery = renderMarkdownToHtml('[Setup](../guide.md?mode=basic#setup)', 'api/index', 'prs-af');
  assert.ok(renderedWithQuery.includes('href="/prs-af/docs/guide?mode=basic#setup"'));

  // Traversal attack blocked in rendered HTML
  const renderedAttack = renderMarkdownToHtml('[Hack](../../../../etc/passwd)', 'api/index', 'en');
  assert.ok(renderedAttack.includes('[unsafe link blocked]'));
  assert.ok(!renderedAttack.includes('passwd'));
});

test('router & 404: not-found route detection and noindex SEO metadata', () => {
  const invalidSection = parseRoutePath('/en/non-existent-section');
  assert.equal(invalidSection.route, 'not-found');
  assert.equal(invalidSection.lang, 'en');

  const invalidSlug = parseRoutePath('/en/docs/invalid-doc-slug-xyz');
  assert.equal(invalidSlug.route, 'not-found');
  assert.equal(invalidSlug.docSlug, 'invalid-doc-slug-xyz');

  const invalidLang = parseRoutePath('/de/about');
  assert.equal(invalidLang.route, 'not-found');

  const metaNotFound = computePageMetadata('en', 'not-found', null);
  assert.equal(metaNotFound.robots, 'noindex, follow');
  assert.ok(metaNotFound.title.includes('404'));

  const metaNotFoundFa = computePageMetadata('fa', 'not-found', null);
  assert.equal(metaNotFoundFa.robots, 'noindex, follow');
  assert.ok(metaNotFoundFa.title.includes('۴۰۴'));
});

test('regression: upstream sync maps fa-AF to prs-af and normalizes version tags', () => {
  assert.equal(mapUpstreamPath('docs/fa-AF/api/calendar.md'), 'docs/prs-af/api/calendar.md');
  assert.equal(mapUpstreamPath('docs/en/api/extraction.md'), 'docs/en/api/extraction.md');
  assert.equal(mapUpstreamPath('README.fa-AF.md'), 'README.fa-AF.md');
  assert.equal(normalizeVersionTag('v3.3.4'), '3.3.4');
  assert.equal(normalizeVersionTag('3.3.4'), '3.3.4');

  const parity = computeDocParity(path.resolve(process.cwd(), 'repo_data'));
  assert.equal(parity.counts.en, 25);
  assert.equal(parity.counts.fa, 25);
  assert.equal(parity.counts['prs-af'], 25);
  assert.equal(parity.counts.tg, 25);
  assert.equal(parity.counts.development, 13);
  assert.equal(parity.isComplete, true);
  assert.ok(ALL_DOCS.some((d) => d.slug === `development/RELEASE_AUDIT_${REPO_METADATA.version}`));
});

test('regression: duplicate markdown heading IDs are deduplicated consistently', () => {
  const html = renderMarkdownToHtml('## Parameters\n\nFirst\n\n## Parameters\n\nSecond');
  assert.ok(html.includes('id="parameters"'));
  assert.ok(html.includes('id="parameters-2"'));
});

test('regression: v3.3.4 calendar and extraction docs are indexed with clean snippets', () => {
  const enCal = searchDocumentation('calendar', 'en');
  assert.ok(enCal.some((r) => r.doc.slug === 'api/calendar' || r.doc.slug === 'tutorials/calendar'));
  assert.ok(enCal[0].snippet.length > 0);

  const faExtract = searchDocumentation('استخراج', 'fa');
  assert.ok(faExtract.some((r) => r.doc.slug === 'api/extraction'));
});

test('regression: changelog parser captures dateless v3.3.4 release and security section', () => {
  assert.equal(RELEASES_DATA[0].version, '3.3.4');
  assert.ok(Array.isArray(RELEASES_DATA[0].security));
  assert.ok((RELEASES_DATA[0].security?.length || 0) > 0);
  assert.ok(RELEASES_DATA.length >= 8);
});

test('regression: subpath legacy /es redirect forwards basePath cleanly', () => {
  const parsed = parseRoutePath('/parsikit-website/es/docs/api/calendar', '/parsikit-website');
  assert.equal(parsed.isLegacyRedirect, true);
  assert.equal(parsed.lang, 'en');
  assert.equal(parsed.route, 'docs');
  assert.equal(parsed.docSlug, 'api/calendar');
  assert.equal(parsed.redirectTarget, '/en/docs/api/calendar');
});

test('security regression: sanitizeHtml enforces explicit allowlist and strips nested bypasses', () => {
  const hostile = [
    '<!-- hidden -->',
    '<script>alert(1)</script>',
    '<scr<script>ipt>alert(2)</scr</script>ipt>',
    '<iframe src="https://evil.example">frame</iframe>',
    '<svg onload="alert(3)"><circle r="5"></circle></svg>',
    '<form action="https://evil.example"><input type="text" name="pw"></form>',
    '<p style="color:red" onclick="alert(4)">Safe text</p>',
    '<a href="javascript:alert(5)" target="_self">Bad link</a>',
    '<img src="x" onerror="alert(6)" alt="pic">',
    '<a href="https://github.com/MRThugh/ParsiKit" target="_blank">Repo</a>',
    '<button type="submit" data-pk-copy="true" onclick="alert(7)" class="pk-copy-btn">Copy</button>',
    '<input type="checkbox" checked disabled>',
    '<input type="text" value="nope">',
  ].join('\n');

  const cleaned = sanitizeHtml(hostile);

  assert.ok(!cleaned.includes('<script'));
  assert.ok(!cleaned.includes('alert(1)'));
  assert.ok(!cleaned.includes('<iframe'));
  assert.ok(!cleaned.includes('<svg'));
  assert.ok(!cleaned.includes('<form'));
  assert.ok(!cleaned.includes('onclick'));
  assert.ok(!cleaned.includes('onerror'));
  assert.ok(!cleaned.includes('onload'));
  assert.ok(!cleaned.includes('style='));
  assert.ok(!cleaned.includes('javascript:'));
  assert.ok(!cleaned.includes('type="text"'));
  assert.ok(!cleaned.includes('type="submit"'));
  assert.ok(!cleaned.includes('<!--'));

  // Preserved safe markup & enforced attributes
  assert.ok(cleaned.includes('<p>Safe text</p>'));
  assert.ok(cleaned.includes('href="https://github.com/MRThugh/ParsiKit"'));
  assert.ok(cleaned.includes('rel="noopener noreferrer"'));
  assert.ok(cleaned.includes('<button type="button" data-pk-copy="true" class="pk-copy-btn">Copy</button>'));
  assert.ok(cleaned.includes('<input type="checkbox" checked disabled />'));
});

test('sync regression: validateStagedRepoData hard-fails on incomplete locale parity', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pk-sync-parity-'));
  try {
    fs.writeFileSync(path.join(tmp, 'pyproject.toml'), '[project]\nname = "parsikit"\nversion = "3.3.4"\n');
    fs.writeFileSync(path.join(tmp, 'CHANGELOG.md'), '## [3.3.4]\n');
    fs.writeFileSync(path.join(tmp, 'LICENSE'), 'MIT\n');

    for (const loc of ['fa', 'en', 'prs-af', 'tg']) {
      fs.mkdirSync(path.join(tmp, 'docs', loc), { recursive: true });
      fs.writeFileSync(path.join(tmp, 'docs', loc, 'index.md'), '# Home\n');
    }
    // Only add extra doc in en -> incomplete parity
    fs.writeFileSync(path.join(tmp, 'docs', 'en', 'only-en.md'), '# Only EN\n');

    assert.throws(() => validateStagedRepoData(tmp), /parity|missing/i);

    // Complete parity passes
    for (const loc of ['fa', 'prs-af', 'tg']) {
      fs.writeFileSync(path.join(tmp, 'docs', loc, 'only-en.md'), '# Match\n');
    }
    const result = validateStagedRepoData(tmp);
    assert.equal(result.parity.isComplete, true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('sync regression: promoteStagedDir preserves unmanaged files and deletes stale managed files', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'pk-sync-promote-'));
  const staged = path.join(tmpRoot, 'staged');
  const target = path.join(tmpRoot, 'target');
  try {
    fs.mkdirSync(staged, { recursive: true });
    fs.mkdirSync(target, { recursive: true });

    // Existing website-owned file (NOT in manifest) + old upstream managed file
    fs.writeFileSync(path.join(target, 'website-owned.txt'), 'keep me');
    fs.writeFileSync(path.join(target, 'old-upstream.md'), 'remove me');
    fs.writeFileSync(
      path.join(target, MANAGED_MANIFEST_FILENAME),
      JSON.stringify({ version: 1, managedFiles: ['old-upstream.md', 'shared.md'] }, null, 2)
    );
    fs.writeFileSync(path.join(target, 'shared.md'), 'v1');

    // New staging has shared.md (updated) + new-upstream.md (added)
    fs.writeFileSync(path.join(staged, 'shared.md'), 'v2');
    fs.writeFileSync(path.join(staged, 'new-upstream.md'), 'added');

    promoteStagedDir(staged, target);

    assert.equal(fs.readFileSync(path.join(target, 'website-owned.txt'), 'utf-8'), 'keep me');
    assert.equal(fs.existsSync(path.join(target, 'old-upstream.md')), false);
    assert.equal(fs.readFileSync(path.join(target, 'shared.md'), 'utf-8'), 'v2');
    assert.equal(fs.readFileSync(path.join(target, 'new-upstream.md'), 'utf-8'), 'added');

    const manifest = JSON.parse(fs.readFileSync(path.join(target, MANAGED_MANIFEST_FILENAME), 'utf-8'));
    assert.deepEqual(manifest.managedFiles.sort(), ['new-upstream.md', 'shared.md']);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test('sync regression: downloadWithConcurrency aborts peers and waits for settlement before throwing', async () => {
  const settled: string[] = [];
  let abortedSeen = false;
  let launched = 0;

  await assert.rejects(
    downloadWithConcurrency(['fail', 'slow', 'never'], 2, async (item, signal) => {
      launched++;
      if (item === 'fail') {
        await new Promise((r) => setTimeout(r, 10));
        settled.push('fail');
        throw new Error('boom');
      }
      if (item === 'slow') {
        await new Promise((r) => setTimeout(r, 35));
        if (signal.aborted) abortedSeen = true;
        settled.push('slow');
        return;
      }
      settled.push('never');
    }),
    /boom/
  );

  // 'slow' worker finished settling before promise rejected; 'never' was never launched after abort
  assert.ok(settled.includes('slow'));
  assert.equal(abortedSeen, true);
  assert.equal(launched, 2);
});

test('brand asset integrity: public/assets/parsi-kit.svg matches canonical SHA-256 and stays sandboxed', () => {
  const publicPath = path.resolve(process.cwd(), 'public/assets/parsi-kit.svg');
  assert.ok(fs.existsSync(publicPath), 'public/assets/parsi-kit.svg must exist');

  const publicHash = crypto.createHash('sha256').update(fs.readFileSync(publicPath)).digest('hex');
  assert.equal(publicHash, 'c01b448163a135d920bc336602728627ab737f51784c5656ac6af7f75a83245b');

  const componentSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/InteractiveBrandMark.tsx'),
    'utf-8'
  );
  assert.ok(componentSrc.includes('assets/parsi-kit.svg'));
  const sandboxMatch = componentSrc.match(/sandbox="([^"]*)"/);
  assert.ok(sandboxMatch, 'iframe must declare explicit sandbox attribute');
  assert.equal(sandboxMatch[1], 'allow-scripts');
  assert.ok(!componentSrc.includes('dangerouslySetInnerHTML'));
  assert.ok(!componentSrc.includes('<svg'));
});

test('clipboard regression: returns false when empty or when Clipboard API and fallback both fail', async () => {
  assert.equal(await copyTextToClipboard(''), false);

  const origWindow = globalThis.window;
  const origNavigator = globalThis.navigator;
  const origDocument = globalThis.document;

  try {
    // 1. Clipboard API success returns true
    Object.defineProperty(globalThis, 'window', {
      value: { isSecureContext: true },
      configurable: true,
    });
    Object.defineProperty(globalThis, 'navigator', {
      value: { clipboard: { writeText: async () => {} } },
      configurable: true,
    });
    Object.defineProperty(globalThis, 'document', {
      value: undefined,
      configurable: true,
    });
    assert.equal(await copyTextToClipboard('pip install parsikit'), true);

    // 2. Clipboard API rejects + execCommand returns false => MUST return false (no fake success)
    const mockTextarea = {
      value: '',
      style: {} as Record<string, string>,
      parentNode: { removeChild: () => {} },
      setAttribute: () => {},
      focus: () => {},
      select: () => {},
      setSelectionRange: () => {},
    };
    Object.defineProperty(globalThis, 'navigator', {
      value: {
        clipboard: {
          writeText: async () => {
            throw new Error('Permission denied');
          },
        },
      },
      configurable: true,
    });
    Object.defineProperty(globalThis, 'document', {
      value: {
        activeElement: null,
        body: { appendChild: () => {} },
        createElement: () => mockTextarea,
        execCommand: () => false,
      },
      configurable: true,
    });
    assert.equal(await copyTextToClipboard('pip install parsikit'), false);

    // 3. Clipboard API rejects + execCommand returns true => returns true
    Object.defineProperty(globalThis, 'document', {
      value: {
        activeElement: null,
        body: { appendChild: () => {} },
        createElement: () => mockTextarea,
        execCommand: () => true,
      },
      configurable: true,
    });
    assert.equal(await copyTextToClipboard('pip install parsikit'), true);

    // 4. Missing both API and document => returns false
    Object.defineProperty(globalThis, 'navigator', { value: {}, configurable: true });
    Object.defineProperty(globalThis, 'document', { value: undefined, configurable: true });
    assert.equal(await copyTextToClipboard('pip install parsikit'), false);
  } finally {
    Object.defineProperty(globalThis, 'window', { value: origWindow, configurable: true });
    Object.defineProperty(globalThis, 'navigator', { value: origNavigator, configurable: true });
    Object.defineProperty(globalThis, 'document', { value: origDocument, configurable: true });
  }
});

test('motion regression: getSearchShortcutLabel adapts to OS platform', () => {
  const origNavigator = globalThis.navigator;
  try {
    Object.defineProperty(globalThis, 'navigator', {
      value: { platform: 'MacIntel', userAgent: 'Mozilla/5.0 (Macintosh)' },
      configurable: true,
    });
    assert.equal(getSearchShortcutLabel(), '⌘K');

    Object.defineProperty(globalThis, 'navigator', {
      value: { platform: 'Win32', userAgent: 'Mozilla/5.0 (Windows NT 10.0)' },
      configurable: true,
    });
    assert.equal(getSearchShortcutLabel(), 'Ctrl+K');

    Object.defineProperty(globalThis, 'navigator', {
      value: { platform: 'Linux x86_64', userAgent: 'Mozilla/5.0 (X11; Linux x86_64)' },
      configurable: true,
    });
    assert.equal(getSearchShortcutLabel(), 'Ctrl+K');

    Object.defineProperty(globalThis, 'navigator', { value: undefined, configurable: true });
    assert.equal(getSearchShortcutLabel(), 'Ctrl+K');
  } finally {
    Object.defineProperty(globalThis, 'navigator', { value: origNavigator, configurable: true });
  }
});

test('ui/a11y regression: single <main>, CopyButton, Header breakpoint, SearchModal focus trap, and token parity', () => {
  const docsSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/DocumentationView.tsx'),
    'utf-8'
  );
  const docsNoComments = docsSrc.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
  assert.ok(!/<main\b/.test(docsNoComments), 'DocumentationView must not nest a second <main> landmark');
  assert.ok(!docsSrc.includes('if (currentId) setActiveHeadingId(currentId)'), 'active heading must clear at top of document');
  assert.ok(docsSrc.includes('copyTextToClipboard'), 'DocumentationView must use shared clipboard utility');

  const copyBtnSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ui/CopyButton.tsx'),
    'utf-8'
  );
  assert.ok(!copyBtnSrc.includes('animate-in'), 'CopyButton must not rely on missing animate-in utility');
  assert.ok(copyBtnSrc.includes('useCopyFeedback'), 'CopyButton must use shared useCopyFeedback hook');

  const headerSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/Header.tsx'),
    'utf-8'
  );
  assert.ok(headerSrc.includes('hidden lg:flex'), 'Header desktop nav must switch at lg: to prevent tablet crowding');
  assert.ok(headerSrc.includes('getSearchShortcutLabel'), 'Header must display OS-aware shortcut label');
  assert.ok(headerSrc.includes('inert={isSearchOpen'), 'Header must be inert while SearchModal is open');

  const appSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf-8');
  assert.ok(appSrc.includes('inert={isSearchOpen'), 'Main content must be inert while SearchModal is open');

  const footerSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/Footer.tsx'), 'utf-8');
  assert.ok(footerSrc.includes('inert={isSearchOpen'), 'Footer must be inert while SearchModal is open');

  const modalSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/SearchModal.tsx'),
    'utf-8'
  );
  assert.ok(modalSrc.includes('previouslyFocusedRef'), 'SearchModal must restore focus on close');
  assert.ok(modalSrc.includes("overflow = 'hidden'"), 'SearchModal must lock background scroll');
  assert.ok(modalSrc.includes("e.key === 'Tab'"), 'SearchModal must trap Tab focus');
  assert.ok(modalSrc.includes('clearTimeout'), 'SearchModal must clean up focus timer');

  const changelogSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ChangelogView.tsx'),
    'utf-8'
  );
  assert.ok(!changelogSrc.includes('var(--danger)'), 'ChangelogView must use defined --error token instead of --danger');

  const cssSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf-8');
  const expectedCssVars = [
    '--primary-contrast',
    '--code-background',
    '--code-border',
    '--code-text',
    '--code-muted',
    '--code-accent',
    '--code-success',
    '--code-error',
    '--cta-panel-bg',
    '--cta-panel-border',
    '--cta-panel-text',
    '--cta-panel-muted',
    '--cta-panel-accent',
    '--error',
  ];
  for (const v of expectedCssVars) {
    assert.ok(cssSrc.includes(`${v}:`), `src/index.css must define ${v}`);
  }
  assert.equal(SEMANTIC_PALETTES.light.primaryContrast, '#FFFFFF');
  assert.equal(SEMANTIC_PALETTES.dark.primaryContrast, '#0B1412');
  assert.ok(cssSrc.includes('.pk-copy-pop'));
  assert.ok(cssSrc.includes('[aria-invalid="true"]'));
});

test('remediation regression: SearchModal ARIA, doc count parity, base-path assets, manifest tokens, overflow & race guards', () => {
  // 1. Searchable doc count matches shared helper across all locales (25 localized + 13 EN dev docs = 38)
  for (const lang of VALID_LANGS) {
    const docs = getSearchableDocsForLang(lang);
    assert.equal(docs.length, 38, `Expected 38 searchable docs for locale ${lang}`);
  }

  const searchModalSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/SearchModal.tsx'),
    'utf-8'
  );
  assert.ok(searchModalSrc.includes('getSearchableDocsForLang'), 'SearchModal must use getSearchableDocsForLang');
  assert.ok(searchModalSrc.includes('aria-live="polite"'), 'SearchModal must announce result count via polite live region');
  assert.ok(
    searchModalSrc.includes('aria-controls={hasResults ? listboxId : undefined}'),
    'SearchModal combobox must only reference listbox when results exist'
  );
  assert.ok(
    searchModalSrc.includes('hasResults && (') && searchModalSrc.includes('role="listbox"'),
    'SearchModal must only mount role="listbox" when results exist'
  );

  const docsSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/DocumentationView.tsx'),
    'utf-8'
  );
  assert.ok(docsSrc.includes('getSearchableDocsForLang'), 'DocumentationView must reuse getSearchableDocsForLang');
  assert.ok(docsSrc.includes('WeakMap<HTMLButtonElement'), 'DocumentationView must guard delegated copy timers with WeakMap');

  const prerenderSrc = fs.readFileSync(path.resolve(process.cwd(), 'scripts/prerender.ts'), 'utf-8');
  assert.ok(prerenderSrc.includes('getSearchableDocsForLang'), 'prerender.ts must reuse getSearchableDocsForLang');

  // 2. Clipboard hook monotonic request guard
  const clipboardSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/lib/clipboard.ts'), 'utf-8');
  assert.ok(clipboardSrc.includes('requestIdRef'), 'useCopyFeedback must guard against overlapping async copies');

  // 3. index.html uses %BASE_URL% instead of hardcoded root-relative static asset paths
  const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
  assert.ok(!/(?:href|src)="\/(?:favicon|apple-touch-icon|parsikit-logo|site\.webmanifest|fonts\/)/.test(indexHtml), 'index.html must not hardcode root-relative asset paths');
  assert.ok(indexHtml.includes('%BASE_URL%fonts/Vazirmatn-Regular.woff2'), 'index.html must use %BASE_URL% for fonts');
  assert.ok(indexHtml.includes('%BASE_URL%site.webmanifest'), 'index.html must use %BASE_URL% for webmanifest');

  // 4. Web manifest colors match Persian Manuscript design tokens
  const staticManifest = JSON.parse(
    fs.readFileSync(path.resolve(process.cwd(), 'public/site.webmanifest'), 'utf-8')
  );
  const generatedManifest = buildWebManifest('');
  assert.equal(staticManifest.background_color, SEMANTIC_PALETTES.light.background);
  assert.equal(staticManifest.theme_color, SEMANTIC_PALETTES.light.primary);
  assert.equal(generatedManifest.background_color, SEMANTIC_PALETTES.light.background);
  assert.equal(generatedManifest.theme_color, SEMANTIC_PALETTES.light.primary);

  // 5. Cross-platform clean script in package.json
  const pkg = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'package.json'), 'utf-8'));
  assert.equal(pkg.scripts.clean, 'node scripts/clean.mjs');
  assert.ok(fs.existsSync(path.resolve(process.cwd(), 'scripts/clean.mjs')));

  // 6. No overflow-x: clip hiding bugs on html/body and no nowrap override on inline code
  const cssSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf-8');
  assert.ok(!cssSrc.includes('overflow-x: clip'), 'src/index.css must not mask overflow with overflow-x: clip');
  assert.ok(!/\.pk-inline-code\s*\{[^}]*white-space:\s*nowrap/.test(cssSrc), '.pk-inline-code must wrap cleanly');
});



