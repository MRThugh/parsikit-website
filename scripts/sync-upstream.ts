/**
 * Real Upstream Repository Synchronization & Verification Engine
 * Authoritative Upstream: https://github.com/MRThugh/ParsiKit
 *
 * Safely synchronizes library metadata, CHANGELOG, READMEs, examples, and
 * multilingual documentation into repo_data/ while preserving website-owned files.
 *
 * Locale Mapping:
 *   upstream docs/fa     -> repo_data/docs/fa
 *   upstream docs/en     -> repo_data/docs/en
 *   upstream docs/fa-AF  -> repo_data/docs/prs-af
 *   upstream docs/tg     -> repo_data/docs/tg
 *   upstream docs/development -> repo_data/docs/development
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { parse } from 'smol-toml';

const UPSTREAM_OWNER = 'MRThugh';
const UPSTREAM_REPO = 'ParsiKit';
const UPSTREAM_REPO_URL = `https://github.com/${UPSTREAM_OWNER}/${UPSTREAM_REPO}`;
const LOCALES = ['fa', 'en', 'prs-af', 'tg'] as const;

export interface LocaleParityReport {
  counts: Record<(typeof LOCALES)[number] | 'development', number>;
  missingByLocale: Partial<Record<(typeof LOCALES)[number], string[]>>;
  isComplete: boolean;
}

export interface SyncDiffSummary {
  added: string[];
  updated: string[];
  removed: string[];
  renamed: Array<{ from: string; to: string }>;
  unchangedCount: number;
}

export interface SyncStatus {
  repository: string;
  author: string;
  ref: string;
  commitSha?: string;
  upstreamTag?: string;
  localVersion: string;
  versionMatch: boolean;
  pythonRequirement: string;
  license: string;
  isUpstreamReachable: boolean;
  syncMode: 'github-raw' | 'local-path';
  lastSyncedAt: string;
  totalDocsFound: number;
  parity: LocaleParityReport;
  diff: SyncDiffSummary;
}

/**
 * Maps an upstream repository path to its target path relative to repo_data/.
 * Returns null for files that should not be mirrored into repo_data/.
 */
export function mapUpstreamPath(upstreamPath: string): string | null {
  const rootFiles = new Set([
    'pyproject.toml',
    'CHANGELOG.md',
    'LICENSE',
    'README.md',
    'README.fa.md',
    'README.fa-AF.md',
    'README.tg.md',
  ]);
  if (rootFiles.has(upstreamPath)) {
    return upstreamPath;
  }

  if (upstreamPath.startsWith('examples/') && upstreamPath.endsWith('.py')) {
    return upstreamPath;
  }

  if (upstreamPath === 'docs/README.md') {
    return upstreamPath;
  }

  if (upstreamPath.startsWith('docs/') && upstreamPath.endsWith('.md')) {
    // Map upstream Afghan Dari locale directory fa-AF -> website prs-af
    if (upstreamPath.startsWith('docs/fa-AF/')) {
      return `docs/prs-af/${upstreamPath.slice('docs/fa-AF/'.length)}`;
    }
    if (
      upstreamPath.startsWith('docs/fa/') ||
      upstreamPath.startsWith('docs/en/') ||
      upstreamPath.startsWith('docs/tg/') ||
      upstreamPath.startsWith('docs/development/')
    ) {
      return upstreamPath;
    }
  }

  return null;
}

export function normalizeVersionTag(tag?: string): string | undefined {
  if (!tag) return undefined;
  return tag.trim().replace(/^v/i, '');
}

function sha256File(filePath: string): string {
  const buf = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function collectFilesRecursive(dir: string, base = dir): Map<string, string> {
  const map = new Map<string, string>();
  if (!fs.existsSync(dir)) return map;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.sync-')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      for (const [k, v] of collectFilesRecursive(full, base)) {
        map.set(k, v);
      }
    } else if (entry.isFile()) {
      map.set(path.relative(base, full).replace(/\\/g, '/'), sha256File(full));
    }
  }
  return map;
}

export function computeDocParity(repoDataDir: string): LocaleParityReport {
  const docsDir = path.join(repoDataDir, 'docs');
  const slugsByLocale: Record<(typeof LOCALES)[number], Set<string>> = {
    fa: new Set(),
    en: new Set(),
    'prs-af': new Set(),
    tg: new Set(),
  };

  const counts: LocaleParityReport['counts'] = {
    fa: 0,
    en: 0,
    'prs-af': 0,
    tg: 0,
    development: 0,
  };

  for (const locale of LOCALES) {
    const dir = path.join(docsDir, locale);
    const files = collectFilesRecursive(dir);
    for (const rel of files.keys()) {
      if (rel.endsWith('.md')) {
        slugsByLocale[locale].add(rel.replace(/\.md$/, ''));
      }
    }
    counts[locale] = slugsByLocale[locale].size;
  }

  const devFiles = collectFilesRecursive(path.join(docsDir, 'development'));
  for (const rel of devFiles.keys()) {
    if (rel.endsWith('.md')) counts.development++;
  }

  const allSlugs = new Set<string>();
  for (const locale of LOCALES) {
    for (const slug of slugsByLocale[locale]) {
      allSlugs.add(slug);
    }
  }

  const missingByLocale: Partial<Record<(typeof LOCALES)[number], string[]>> = {};
  let isComplete = true;

  for (const locale of LOCALES) {
    const missing = [...allSlugs].filter((slug) => !slugsByLocale[locale].has(slug)).sort();
    if (missing.length > 0) {
      missingByLocale[locale] = missing;
      isComplete = false;
    }
    if (counts[locale] === 0) {
      isComplete = false;
    }
  }

  return { counts, missingByLocale, isComplete };
}

function computeDiff(existingDir: string, stagedDir: string): SyncDiffSummary {
  const oldMap = collectFilesRecursive(existingDir);
  const newMap = collectFilesRecursive(stagedDir);

  const added: string[] = [];
  const updated: string[] = [];
  const removed: string[] = [];
  let unchangedCount = 0;

  for (const [rel, hash] of newMap) {
    if (!oldMap.has(rel)) {
      added.push(rel);
    } else if (oldMap.get(rel) !== hash) {
      updated.push(rel);
    } else {
      unchangedCount++;
    }
  }

  for (const rel of oldMap.keys()) {
    if (!newMap.has(rel)) {
      removed.push(rel);
    }
  }

  // Detect probable renames (exact SHA-256 content match between removed and added files)
  const renamed: Array<{ from: string; to: string }> = [];
  const removedByHash = new Map<string, string[]>();
  for (const rel of removed) {
    const h = oldMap.get(rel)!;
    const list = removedByHash.get(h) || [];
    list.push(rel);
    removedByHash.set(h, list);
  }

  for (const rel of [...added]) {
    const h = newMap.get(rel)!;
    const matches = removedByHash.get(h);
    if (matches && matches.length > 0) {
      const from = matches.shift()!;
      renamed.push({ from, to: rel });
    }
  }

  return {
    added: added.sort(),
    updated: updated.sort(),
    removed: removed.sort(),
    renamed,
    unchangedCount,
  };
}

async function fetchJson<T>(url: string, timeoutMs = 10000): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  const headers: Record<string, string> = {
    'User-Agent': 'ParsiKit-Website-Sync/2.0',
    Accept: 'application/vnd.github.v3+json',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  try {
    const res = await fetch(url, { signal: controller.signal, headers });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ${url}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchText(
  url: string,
  timeoutMs = 12000,
  maxRetries = 3,
  outerSignal?: AbortSignal
): Promise<string> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    if (outerSignal?.aborted) {
      throw outerSignal.reason instanceof Error
        ? outerSignal.reason
        : new Error(`Aborted fetching ${url}`);
    }
    const controller = new AbortController();
    const onOuterAbort = () => controller.abort(outerSignal?.reason);
    outerSignal?.addEventListener('abort', onOuterAbort, { once: true });
    const timeout = setTimeout(() => controller.abort(new Error(`Timeout fetching ${url}`)), timeoutMs);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { 'User-Agent': 'ParsiKit-Website-Sync/2.0' },
      });
      if (res.ok) {
        return await res.text();
      }
      if ((res.status === 429 || res.status >= 500) && attempt < maxRetries && !outerSignal?.aborted) {
        lastError = new Error(`HTTP ${res.status} fetching ${url}`);
        await new Promise((r) => setTimeout(r, 350 * Math.pow(2, attempt)));
        continue;
      }
      throw new Error(`HTTP ${res.status} fetching ${url}`);
    } catch (err) {
      lastError = err;
      if (outerSignal?.aborted) {
        throw err;
      }
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 350 * Math.pow(2, attempt)));
        continue;
      }
      throw err;
    } finally {
      clearTimeout(timeout);
      outerSignal?.removeEventListener('abort', onOuterAbort);
    }
  }
  throw lastError instanceof Error ? lastError : new Error(`Failed fetching ${url}`);
}

async function resolveLatestUpstreamRef(): Promise<{ ref: string; tag?: string }> {
  // Prefer /releases/latest, fall back to /tags (handles repos with git tags without GitHub Release objects)
  try {
    const release = await fetchJson<{ tag_name?: string }>(
      `https://api.github.com/repos/${UPSTREAM_OWNER}/${UPSTREAM_REPO}/releases/latest`
    );
    if (release.tag_name) {
      return { ref: release.tag_name, tag: release.tag_name };
    }
  } catch {
    // Try tags endpoint
  }

  const tags = await fetchJson<Array<{ name: string }>>(
    `https://api.github.com/repos/${UPSTREAM_OWNER}/${UPSTREAM_REPO}/tags`
  );
  if (Array.isArray(tags) && tags.length > 0 && tags[0].name) {
    return { ref: tags[0].name, tag: tags[0].name };
  }

  const repoInfo = await fetchJson<{ default_branch?: string }>(
    `https://api.github.com/repos/${UPSTREAM_OWNER}/${UPSTREAM_REPO}`
  );
  return { ref: repoInfo.default_branch || 'main' };
}

function parseArg(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1]) {
    return process.argv[idx + 1];
  }
  return undefined;
}

export const MANAGED_MANIFEST_FILENAME = '.sync-manifest.json';

export async function downloadWithConcurrency<T>(
  items: T[],
  limit: number,
  worker: (item: T, signal: AbortSignal) => Promise<void>
): Promise<void> {
  const controller = new AbortController();
  let cursor = 0;
  let firstError: unknown = null;
  let hasError = false;

  const runnerCount = Math.max(0, Math.min(limit, items.length));
  const runners = Array.from({ length: runnerCount }, async () => {
    while (!controller.signal.aborted && cursor < items.length) {
      const idx = cursor++;
      try {
        await worker(items[idx], controller.signal);
      } catch (err) {
        if (!hasError) {
          hasError = true;
          firstError = err;
          controller.abort(err);
        }
        return;
      }
    }
  });

  // Always wait for every worker to settle before returning so callers can safely clean up staging
  await Promise.allSettled(runners);

  if (hasError) {
    throw firstError instanceof Error ? firstError : new Error(String(firstError));
  }
}

export function validateStagedRepoData(stagedDir: string) {
  const requiredFiles = ['pyproject.toml', 'CHANGELOG.md', 'LICENSE'];
  for (const rel of requiredFiles) {
    const full = path.join(stagedDir, rel);
    if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
      throw new Error(`Upstream completeness check failed: missing or empty ${rel}`);
    }
  }

  const pyprojectRaw = fs.readFileSync(path.join(stagedDir, 'pyproject.toml'), 'utf-8');
  const parsed = parse(pyprojectRaw) as Record<string, any>;
  const project = parsed?.project;
  if (!project || !project.version || !project.name) {
    throw new Error('Upstream pyproject.toml missing required [project].name or [project].version');
  }

  const parity = computeDocParity(stagedDir);
  for (const locale of LOCALES) {
    if (parity.counts[locale] === 0) {
      throw new Error(`Upstream completeness check failed: locale '${locale}' has 0 docs`);
    }
  }

  // Hard-fail on any incomplete cross-locale parity
  if (!parity.isComplete) {
    const details = Object.entries(parity.missingByLocale)
      .map(([loc, missing]) => `${loc}: missing [${(missing || []).join(', ')}]`)
      .join('; ');
    throw new Error(
      `Upstream completeness check failed: incomplete documentation parity across locales (${details || 'unknown mismatch'})`
    );
  }

  const authors = Array.isArray(project.authors) ? project.authors : [];
  const primaryAuthor = authors[0] || {};
  return {
    version: String(project.version),
    author: String(primaryAuthor.name || 'Ali Kamrani'),
    pythonRequirement: String(project['requires-python'] || '>=3.10'),
    license:
      typeof project.license === 'object'
        ? String(project.license.text || 'MIT')
        : String(project.license || 'MIT'),
    parity,
  };
}

function readManagedManifest(targetDir: string): Set<string> | null {
  const manifestPath = path.join(targetDir, MANAGED_MANIFEST_FILENAME);
  if (!fs.existsSync(manifestPath)) return null;
  try {
    const raw = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
    if (Array.isArray(raw?.managedFiles)) {
      return new Set(
        raw.managedFiles.filter(
          (f: unknown): f is string => typeof f === 'string' && !f.includes('..') && !path.isAbsolute(f)
        )
      );
    }
  } catch {
    return null;
  }
  return null;
}

function writeManagedManifest(targetDir: string, stagedFiles: Iterable<string>) {
  const manifestPath = path.join(targetDir, MANAGED_MANIFEST_FILENAME);
  const sorted = [...stagedFiles].sort();
  fs.writeFileSync(
    manifestPath,
    JSON.stringify({ version: 1, managedFiles: sorted }, null, 2) + '\n',
    'utf-8'
  );
}

export function promoteStagedDir(stagedDir: string, targetDir: string) {
  fs.mkdirSync(targetDir, { recursive: true });
  const backupDir = `${targetDir}.sync-backup-${Date.now()}`;

  // Preserve backup only during swap
  if (fs.existsSync(targetDir)) {
    fs.cpSync(targetDir, backupDir, { recursive: true });
  }

  try {
    const stagedMap = collectFilesRecursive(stagedDir);
    const stagedSet = new Set(stagedMap.keys());
    const previousManaged = readManagedManifest(targetDir);

    // Only remove files explicitly tracked in the previous managed-file manifest.
    // Unmanaged/website-owned files inside targetDir are NEVER deleted automatically.
    if (previousManaged) {
      for (const managedRel of previousManaged) {
        if (!stagedSet.has(managedRel)) {
          const full = path.join(targetDir, managedRel);
          if (fs.existsSync(full) && fs.statSync(full).isFile()) {
            fs.unlinkSync(full);
          }
        }
      }
    }

    // Copy all staged files cleanly into targetDir
    for (const rel of stagedSet) {
      const src = path.join(stagedDir, rel);
      const dst = path.join(targetDir, rel);
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(src, dst);
    }

    // Persist explicit manifest of files managed by upstream sync
    writeManagedManifest(targetDir, stagedSet);

    // Remove empty directories left behind inside targetDir
    const cleanEmptyDirs = (dir: string) => {
      if (!fs.existsSync(dir)) return;
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.isDirectory()) {
          const sub = path.join(dir, entry.name);
          cleanEmptyDirs(sub);
          if (fs.readdirSync(sub).length === 0) {
            fs.rmdirSync(sub);
          }
        }
      }
    };
    cleanEmptyDirs(targetDir);
  } catch (err) {
    // Rollback cleanly on error
    if (fs.existsSync(backupDir)) {
      fs.rmSync(targetDir, { recursive: true, force: true });
      fs.renameSync(backupDir, targetDir);
    }
    throw err;
  } finally {
    if (fs.existsSync(backupDir)) {
      fs.rmSync(backupDir, { recursive: true, force: true });
    }
  }
}

async function runSync() {
  const repoDataDir = path.resolve(process.cwd(), 'repo_data');
  const stagedDir = path.resolve(process.cwd(), `.sync-staging-${Date.now()}`);
  const localPathArg = parseArg('--local-path');
  const requestedRef = parseArg('--ref') || process.env.PARSIKIT_UPSTREAM_REF;
  const dryRun = process.argv.includes('--dry-run');

  fs.mkdirSync(stagedDir, { recursive: true });

  try {
    let ref = requestedRef || '';
    let upstreamTag: string | undefined;
    let commitSha: string | undefined;
    let syncMode: SyncStatus['syncMode'] = 'github-raw';

    if (localPathArg) {
      syncMode = 'local-path';
      ref = 'local';
      const absLocal = path.resolve(localPathArg);
      if (!fs.existsSync(absLocal)) {
        throw new Error(`Local upstream path does not exist: ${absLocal}`);
      }
      console.log(`Syncing from local ParsiKit repository: ${absLocal}`);
      const files = collectFilesRecursive(absLocal);
      for (const rel of files.keys()) {
        const mapped = mapUpstreamPath(rel);
        if (!mapped) continue;
        const dst = path.join(stagedDir, mapped);
        fs.mkdirSync(path.dirname(dst), { recursive: true });
        fs.copyFileSync(path.join(absLocal, rel), dst);
      }
    } else {
      if (!ref) {
        const resolved = await resolveLatestUpstreamRef();
        ref = resolved.ref;
        upstreamTag = resolved.tag;
      } else {
        upstreamTag = /^v?\d+\.\d+\.\d+/.test(ref) ? ref : undefined;
      }

      console.log(`Fetching upstream file tree from ${UPSTREAM_REPO_URL} @ ${ref}...`);
      const tree = await fetchJson<{
        sha?: string;
        truncated?: boolean;
        tree: Array<{ path: string; type: string; sha: string }>;
      }>(
        `https://api.github.com/repos/${UPSTREAM_OWNER}/${UPSTREAM_REPO}/git/trees/${encodeURIComponent(
          ref
        )}?recursive=1`
      );

      if (tree.truncated) {
        throw new Error('Upstream GitHub tree response was truncated; aborting incomplete sync.');
      }

      commitSha = tree.sha;
      const toSync = tree.tree
        .filter((item) => item.type === 'blob')
        .map((item) => ({ upstream: item.path, target: mapUpstreamPath(item.path) }))
        .filter((item): item is { upstream: string; target: string } => item.target !== null);

      console.log(`Downloading ${toSync.length} authoritative files into staging...`);
      await downloadWithConcurrency(toSync, 4, async ({ upstream, target }, signal) => {
        const url = `https://raw.githubusercontent.com/${UPSTREAM_OWNER}/${UPSTREAM_REPO}/${encodeURIComponent(
          ref
        )}/${upstream.split('/').map(encodeURIComponent).join('/')}`;
        const content = await fetchText(url, 12000, 3, signal);
        if (signal.aborted) return;
        const dst = path.join(stagedDir, target);
        fs.mkdirSync(path.dirname(dst), { recursive: true });
        fs.writeFileSync(dst, content, 'utf-8');
      });
    }

    const validated = validateStagedRepoData(stagedDir);
    const normalizedTag = normalizeVersionTag(upstreamTag);
    const versionMatch = !normalizedTag || normalizedTag === validated.version;

    if (!versionMatch) {
      console.warn(
        `Warning: Upstream tag (${upstreamTag}) does not match pyproject.toml version (${validated.version}).`
      );
    }

    const diff = computeDiff(repoDataDir, stagedDir);
    const totalDocs =
      validated.parity.counts.fa +
      validated.parity.counts.en +
      validated.parity.counts['prs-af'] +
      validated.parity.counts.tg +
      validated.parity.counts.development;

    if (!dryRun) {
      promoteStagedDir(stagedDir, repoDataDir);
    }

    const status: SyncStatus = {
      repository: UPSTREAM_REPO_URL,
      author: validated.author,
      ref,
      commitSha,
      upstreamTag,
      localVersion: validated.version,
      versionMatch,
      pythonRequirement: validated.pythonRequirement,
      license: validated.license,
      isUpstreamReachable: true,
      syncMode,
      lastSyncedAt: new Date().toISOString(),
      totalDocsFound: totalDocs,
      parity: validated.parity,
      diff,
    };

    if (!dryRun) {
      const statusPath = path.resolve(process.cwd(), 'src/data/syncStatus.json');
      fs.mkdirSync(path.dirname(statusPath), { recursive: true });
      fs.writeFileSync(statusPath, JSON.stringify(status, null, 2) + '\n', 'utf-8');
    }

    console.log(`\nUpstream sync ${dryRun ? '(DRY RUN) ' : ''}complete:`);
    console.log(`  Ref / Tag:      ${ref}${commitSha ? ` (${commitSha.slice(0, 7)})` : ''}`);
    console.log(`  Version:        ${validated.version} (tag match: ${versionMatch ? 'yes' : 'no'})`);
    console.log(`  Docs Parity:    fa=${validated.parity.counts.fa}, en=${validated.parity.counts.en}, prs-af=${validated.parity.counts['prs-af']}, tg=${validated.parity.counts.tg}, dev=${validated.parity.counts.development}`);
    console.log(`  Diff Summary:   +${diff.added.length} added, ~${diff.updated.length} updated, -${diff.removed.length} removed, ${diff.unchangedCount} unchanged`);
    if (diff.renamed.length > 0) {
      console.log(`  Renames:        ${diff.renamed.map((r) => `${r.from} -> ${r.to}`).join(', ')}`);
    }
    if (!validated.parity.isComplete) {
      console.warn('  Missing by locale:', JSON.stringify(validated.parity.missingByLocale));
    }
  } finally {
    if (fs.existsSync(stagedDir)) {
      fs.rmSync(stagedDir, { recursive: true, force: true });
    }
  }
}

if (process.argv[1] && process.argv[1].endsWith('sync-upstream.ts')) {
  runSync().catch((err) => {
    console.error('Upstream sync FAILED:', err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
