import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import { chromium, type Browser, type Page } from 'playwright';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SCREENSHOT_DIR = path.resolve(process.cwd(), '.tmp-screenshots');

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function startStaticServer(rootDir: string): Promise<{ server: http.Server; baseUrl: string }> {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      let pathname = decodeURIComponent(reqUrl.pathname);
      if (pathname.includes('..')) {
        res.statusCode = 403;
        res.end('Forbidden');
        return;
      }

      const candidate = path.join(rootDir, pathname);
      let filePath: string | null = null;

      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        filePath = candidate;
      } else if (fs.existsSync(path.join(candidate, 'index.html'))) {
        filePath = path.join(candidate, 'index.html');
      } else if (!path.extname(pathname)) {
        const fallback = path.join(rootDir, 'index.html');
        if (fs.existsSync(fallback)) filePath = fallback;
      }

      if (!filePath) {
        res.statusCode = 404;
        res.end('Not found');
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
      fs.createReadStream(filePath).pipe(res);
    });

    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address() as AddressInfo;
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function resolveBrowser(): Promise<Browser> {
  const preinstalled = '/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell';
  if (fs.existsSync(preinstalled)) {
    return chromium.launch({
      executablePath: preinstalled,
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
  }
  return chromium.launch({ headless: true });
}

interface OverflowReport {
  url: string;
  width: number;
  height: number;
  scrollWidth: number;
  innerWidth: number;
  offenders: Array<{ tag: string; text: string; left: number; right: number; width: number }>;
}

interface OverlapReport {
  lang: string;
  width: number;
  a: string;
  b: string;
}

interface TouchTargetIssue {
  route: string;
  viewport: string;
  tag: string;
  label: string;
  width: number;
  height: number;
}

async function setTheme(page: Page, theme: 'light' | 'dark') {
  await page.evaluate((t) => {
    localStorage.setItem('parsikit_theme', t);
    document.documentElement.classList.toggle('dark', t === 'dark');
    document.documentElement.setAttribute('data-theme', t);
  }, theme);
  await page.waitForTimeout(80);
}

async function checkOverflow(page: Page, url: string, width: number, height: number): Promise<OverflowReport | null> {
  const res = await page.evaluate(() => {
    const innerWidth = window.innerWidth;
    const scrollWidth = document.documentElement.scrollWidth;
    const offenders: Array<{ tag: string; text: string; left: number; right: number; width: number }> = [];
    if (scrollWidth > innerWidth + 1) {
      const els = Array.from(document.querySelectorAll('body *'));
      for (const el of els) {
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden' || style.position === 'fixed') continue;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        if (rect.right > innerWidth + 1.5 || rect.left < -1.5) {
          // Skip descendants of scroll containers that intentionally scroll horizontally
          let p = el.parentElement;
          let insideScrollContainer = false;
          while (p && p !== document.body) {
            const ps = window.getComputedStyle(p);
            if (ps.overflowX === 'auto' || ps.overflowX === 'scroll') {
              insideScrollContainer = true;
              break;
            }
            p = p.parentElement;
          }
          if (!insideScrollContainer) {
            offenders.push({
              tag: `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ').slice(0, 2).join('.') : ''}`,
              text: (el.textContent || '').trim().slice(0, 40),
              left: Math.round(rect.left),
              right: Math.round(rect.right),
              width: Math.round(rect.width),
            });
          }
        }
      }
    }
    return { innerWidth, scrollWidth, offenders: offenders.slice(0, 6) };
  });

  if (res.scrollWidth > res.innerWidth + 1) {
    return { url, width, height, ...res };
  }
  return null;
}

async function checkHeaderOverlaps(page: Page, lang: string, width: number): Promise<OverlapReport[]> {
  return page.evaluate(({ lang, width }) => {
    const header = document.querySelector('header');
    if (!header) return [];
    const items = Array.from(header.querySelectorAll('a, button')).filter((el) => {
      const s = window.getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0;
    });
    const overlaps: OverlapReport[] = [];
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];
        if (a.contains(b) || b.contains(a)) continue;
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        const ix = Math.max(0, Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left));
        const iy = Math.max(0, Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top));
        if (ix > 1 && iy > 1) {
          overlaps.push({
            lang,
            width,
            a: (a.textContent || a.getAttribute('aria-label') || a.tagName).trim().slice(0, 30),
            b: (b.textContent || b.getAttribute('aria-label') || b.tagName).trim().slice(0, 30),
          });
        }
      }
    }
    return overlaps;
  }, { lang, width });
}

async function checkTouchTargets(page: Page, route: string, viewport: string): Promise<TouchTargetIssue[]> {
  return page.evaluate(({ route, viewport }) => {
    const issues: TouchTargetIssue[] = [];
    const els = Array.from(document.querySelectorAll('header a, header button, main a, main button, footer a, footer button, [role="dialog"] button, [role="dialog"] a'));
    for (const el of els) {
      const s = window.getComputedStyle(el);
      if (s.display === 'none' || s.visibility === 'hidden' || s.opacity === '0') continue;
      if (el.closest('p') && el.tagName === 'A') continue; // Inline prose links
      if (el.closest('article.pk-markdown') && el.tagName === 'A') continue; // Inline markdown links
      if (el.classList.contains('sr-only')) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.height < 43.5 || r.width < 43.5) {
        issues.push({
          route,
          viewport,
          tag: el.tagName.toLowerCase(),
          label: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 35),
          width: Math.round(r.width),
          height: Math.round(r.height),
        });
      }
    }
    return issues.slice(0, 15);
  }, { route, viewport });
}

async function main() {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  const { server, baseUrl } = await startStaticServer(DIST_DIR);
  const browser = await resolveBrowser();

  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];
  const overflowReports: OverflowReport[] = [];
  const headerOverlaps: OverlapReport[] = [];
  const touchTargetIssues: TouchTargetIssue[] = [];
  const checks: Record<string, string> = {};

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // Ignore external font CDN network blocks in sandboxed CI
        if (!text.includes('fonts.googleapis.com') && !text.includes('fonts.gstatic.com')) {
          consoleErrors.push(text);
        }
      }
    });
    page.on('pageerror', (err) => pageErrors.push(String(err)));
    page.on('response', (res) => {
      const url = res.url();
      if (url.startsWith(baseUrl) && res.status() >= 400) {
        failedRequests.push(`${res.status()} ${url}`);
      }
    });

    // 1. Capture key desktop & RTL & dark screenshots + verify InteractiveBrandMark iframe
    await page.goto(`${baseUrl}/en`, { waitUntil: 'networkidle' });
    await setTheme(page, 'light');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'en-light-desktop.png'), fullPage: false });

    const brandCheck = await page.evaluate(() => {
      const iframe = document.querySelector('iframe[src*="parsi-kit.svg"]') as HTMLIFrameElement | null;
      if (!iframe) return { ok: false, reason: 'iframe missing' };
      const r = iframe.getBoundingClientRect();
      return {
        ok: r.width > 100 && r.height > 100 && iframe.getAttribute('sandbox') === 'allow-scripts',
        src: iframe.getAttribute('src'),
        sandbox: iframe.getAttribute('sandbox'),
        width: Math.round(r.width),
        height: Math.round(r.height),
      };
    });
    checks['brandIframe'] = JSON.stringify(brandCheck);

    // Check local SVG fetch returns 200
    const svgRes = await page.request.get(`${baseUrl}/assets/parsi-kit.svg`);
    checks['brandSvgStatus'] = `${svgRes.status()}`;

    await setTheme(page, 'dark');
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'en-dark-desktop.png'), fullPage: false });

    // Check touch targets on desktop EN home
    touchTargetIssues.push(...(await checkTouchTargets(page, '/en', '1440x900')));

    // Check FA RTL desktop
    await page.goto(`${baseUrl}/fa`, { waitUntil: 'networkidle' });
    await setTheme(page, 'light');
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'fa-light-desktop.png'), fullPage: false });

    // Check Playground screenshot
    await page.goto(`${baseUrl}/en/playground`, { waitUntil: 'networkidle' });
    await setTheme(page, 'light');
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'playground-en-light.png'), fullPage: false });

    // Check Architecture dark screenshot
    await page.goto(`${baseUrl}/en/architecture`, { waitUntil: 'networkidle' });
    await setTheme(page, 'dark');
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'architecture-en-dark.png'), fullPage: false });

    // Check Changelog FA light screenshot
    await page.goto(`${baseUrl}/fa/changelog`, { waitUntil: 'networkidle' });
    await setTheme(page, 'light');
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'changelog-fa-light.png'), fullPage: false });

    // Check TG dark docs screenshot
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`${baseUrl}/tg/docs/installation`, { waitUntil: 'networkidle' });
    await setTheme(page, 'dark');
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'tg-dark-docs.png'), fullPage: false });
    touchTargetIssues.push(...(await checkTouchTargets(page, '/tg/docs/installation', '1280x800')));

    // 2. Responsive sweep across ALL 13 widths on EN & FA home
    const widths = [320, 360, 375, 390, 430, 480, 640, 768, 820, 1024, 1280, 1440, 1920];
    for (const lang of ['en', 'fa', 'prs-af', 'tg']) {
      await page.goto(`${baseUrl}/${lang}`, { waitUntil: 'networkidle' });
      for (const w of widths) {
        const h = w < 640 ? 812 : 900;
        await page.setViewportSize({ width: w, height: h });
        await page.waitForTimeout(60);
        const ov = await checkOverflow(page, `/${lang}`, w, h);
        if (ov) overflowReports.push(ov);
        if ([768, 820, 1024, 1280, 1440].includes(w)) {
          headerOverlaps.push(...(await checkHeaderOverlaps(page, lang, w)));
        }
        if (lang === 'en' && w === 320) {
          await setTheme(page, 'light');
          await page.waitForTimeout(150);
          await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'en-light-mobile-320.png'), fullPage: false });
        }
        if (lang === 'fa' && w === 375) {
          await setTheme(page, 'dark');
          await page.waitForTimeout(150);
          await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'fa-dark-mobile.png'), fullPage: false });
          touchTargetIssues.push(...(await checkTouchTargets(page, '/fa', '375x812')));
        }
        if (lang === 'prs-af' && w === 1024) {
          await setTheme(page, 'light');
          await page.waitForTimeout(150);
          await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'prs-af-light-tablet-1024.png'), fullPage: false });
        }
      }
    }

    // 3. Sweep sub-routes at mobile (375) & desktop (1280) across all 4 locales
    const routes = ['/docs/installation', '/docs/api/text', '/playground', '/architecture', '/changelog'];
    for (const w of [375, 1280]) {
      await page.setViewportSize({ width: w, height: w === 375 ? 812 : 800 });
      for (const lang of ['en', 'fa', 'prs-af', 'tg']) {
        for (const r of routes) {
          await page.goto(`${baseUrl}/${lang}${r}`, { waitUntil: 'networkidle' });
          await page.waitForTimeout(50);
          const ov = await checkOverflow(page, `/${lang}${r}`, w, w === 375 ? 812 : 800);
          if (ov) overflowReports.push(ov);
        }
      }
    }

    // 4. SearchModal ARIA, doc count, keyboard, focus trap, and short landscape check
    await page.setViewportSize({ width: 667, height: 375 });
    await page.goto(`${baseUrl}/fa`, { waitUntil: 'networkidle' });
    await setTheme(page, 'light');
    await page.waitForTimeout(150);
    const searchBtn = page.locator('header button[aria-label*="Search"], header button[aria-label*="جستجو"], header button:has(svg.lucide-search)').first();
    await searchBtn.focus();
    await page.keyboard.press('Control+k');
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'search-modal-landscape.png'), fullPage: false });

    const modalCheckEmpty = await page.evaluate(() => {
      const dialog = document.querySelector('[role="dialog"]');
      const combo = document.querySelector('[role="combobox"]');
      const listbox = document.querySelector('[role="listbox"]');
      const live = document.querySelector('[aria-live="polite"]');
      const dialogRect = dialog?.getBoundingClientRect();
      return {
        hasDialog: Boolean(dialog),
        hasCombo: Boolean(combo),
        hasListboxWhenEmpty: Boolean(listbox),
        ariaControlsWhenEmpty: combo?.getAttribute('aria-controls') || null,
        hasLiveRegion: Boolean(live),
        dialogFitsHeight: dialogRect ? dialogRect.bottom <= window.innerHeight + 2 && dialogRect.top >= -2 : false,
        mentions38: dialog?.textContent?.includes('38') || dialog?.textContent?.includes('۳۸') || false,
      };
    });
    checks['searchModalEmpty'] = JSON.stringify(modalCheckEmpty);

    await page.fill('[role="combobox"]', 'jalali');
    await page.waitForTimeout(200);
    const modalCheckResults = await page.evaluate(() => {
      const combo = document.querySelector('[role="combobox"]');
      const listbox = document.querySelector('[role="listbox"]');
      const options = document.querySelectorAll('[role="option"]').length;
      return {
        hasListboxWhenResults: Boolean(listbox),
        ariaControlsSet: Boolean(combo?.getAttribute('aria-controls')),
        options,
      };
    });
    checks['searchModalResults'] = JSON.stringify(modalCheckResults);

    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(100);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    const restoredFocus = await page.evaluate(() => document.activeElement?.tagName.toLowerCase() || 'none');
    checks['searchModalEscapeFocus'] = restoredFocus;

    // 5. Short landscape 844x390 check with SearchModal open
    await page.setViewportSize({ width: 844, height: 390 });
    await page.keyboard.press('Control+k');
    await page.waitForTimeout(180);
    const fits844 = await page.evaluate(() => {
      const d = document.querySelector('[role="dialog"]')?.getBoundingClientRect();
      return d ? d.bottom <= window.innerHeight + 2 : false;
    });
    checks['searchModalFits844x390'] = String(fits844);
    await page.keyboard.press('Escape');

    // 6. Browser Back/Forward check
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`${baseUrl}/en`, { waitUntil: 'networkidle' });
    await page.locator('header nav button:has-text("Playground")').first().click();
    await page.waitForTimeout(200);
    const urlAfterClick = page.url();
    await page.goBack();
    await page.waitForTimeout(200);
    const urlAfterBack = page.url();
    await page.goForward();
    await page.waitForTimeout(200);
    const urlAfterForward = page.url();
    checks['backForward'] = JSON.stringify({
      clicked: urlAfterClick.endsWith('/en/playground'),
      back: urlAfterBack.endsWith('/en'),
      forward: urlAfterForward.endsWith('/en/playground'),
    });

    // 7. Header language dropdown keyboard check (ArrowDown / Home / End / Escape)
    await page.goto(`${baseUrl}/en`, { waitUntil: 'networkidle' });
    const langTrigger = page.locator('header button[aria-haspopup="listbox"], header button[aria-haspopup="menu"]').first();
    if (await langTrigger.count()) {
      await langTrigger.focus();
      await langTrigger.click();
      await page.waitForTimeout(150);
      await page.keyboard.press('ArrowDown');
      await page.waitForTimeout(80);
      const afterArrow = await page.evaluate(() => document.activeElement?.textContent?.trim().slice(0, 20) || '');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(120);
      const expandedAfterEsc = await langTrigger.getAttribute('aria-expanded');
      checks['langDropdownKeyboard'] = JSON.stringify({ afterArrow, expandedAfterEsc });
    } else {
      checks['langDropdownKeyboard'] = 'trigger-not-found';
    }

    // 8. Mobile nav drawer Escape check
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${baseUrl}/en`, { waitUntil: 'networkidle' });
    const mobileMenuBtn = page.locator('header button[aria-expanded]').last();
    await mobileMenuBtn.click();
    await page.waitForTimeout(180);
    const opened = await mobileMenuBtn.getAttribute('aria-expanded');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(180);
    const closed = await mobileMenuBtn.getAttribute('aria-expanded');
    checks['mobileDrawerEscape'] = `${opened} -> ${closed}`;

    // 8. Copy button failure simulation (does NOT claim success)
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`${baseUrl}/en`, { waitUntil: 'networkidle' });
    await page.evaluate(`(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: () => Promise.reject(new Error('denied')) },
        configurable: true,
      });
      document.execCommand = () => false;
    })()`);
    const heroCopyBtn = page.locator('main button[aria-label*="Copy"], main button[aria-label*="copy"]').first();
    await heroCopyBtn.click();
    await page.waitForTimeout(200);
    const copyAfterFail = await heroCopyBtn.evaluate((el) => ({
      text: (el.textContent || '').trim(),
      ariaLabel: el.getAttribute('aria-label') || '',
      hasCheck: Boolean(el.querySelector('svg.lucide-check')),
    }));
    checks['copyButtonFailure'] = JSON.stringify(copyAfterFail);

    // 9. Reduced motion context check
    const rmCtx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
    const rmPage = await rmCtx.newPage();
    await rmPage.goto(`${baseUrl}/en`, { waitUntil: 'networkidle' });
    const rmMatches = await rmPage.evaluate(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    checks['reducedMotion'] = String(rmMatches);
    await rmCtx.close();

    console.log(JSON.stringify({
      checks,
      consoleErrors,
      pageErrors,
      failedRequests,
      overflowCount: overflowReports.length,
      overflowReports: overflowReports.slice(0, 20),
      headerOverlapCount: headerOverlaps.length,
      headerOverlaps: headerOverlaps.slice(0, 15),
      touchTargetIssueCount: touchTargetIssues.length,
      touchTargetIssues: touchTargetIssues.slice(0, 25),
      screenshots: fs.readdirSync(SCREENSHOT_DIR).sort(),
    }, null, 2));

    if (consoleErrors.length > 0 || pageErrors.length > 0 || failedRequests.length > 0) {
      process.exitCode = 1;
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
