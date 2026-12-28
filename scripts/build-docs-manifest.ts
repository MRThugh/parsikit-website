import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'smol-toml';
import { getVerifiedSiteUrl, getDeploymentBasePath } from '../src/config/site';

export interface DocHeading {
  id: string;
  text: string;
  level: number;
}

export type DocCategory = 'getting-started' | 'tutorials' | 'guides' | 'api' | 'development';
export type AppLang = 'fa' | 'en' | 'prs-af' | 'tg';

export interface DocEntry {
  id: string;
  slug: string;
  lang: AppLang;
  category: DocCategory;
  title: string;
  summary: string;
  content: string;
  headings: DocHeading[];
  counterpartSlug?: string;
  counterparts?: Partial<Record<AppLang, string>>;
  filePath: string;
}

export interface ReleaseEntry {
  version: string;
  date: string;
  fixed: string[];
  added: string[];
  changed: string[];
  security: string[];
  documentation: string[];
  packaging: string[];
  removed: string[];
  raw: string;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\u0600-\u06FF\u0400-\u04FF]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function stripMarkdownForSummary(line: string): string {
  return line
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseDocFile(filePath: string, lang: AppLang, category: DocCategory, relativePath: string): DocEntry {
  const raw = fs.readFileSync(filePath, 'utf-8').replace(/\r\n/g, '\n');
  const lines = raw.split('\n');

  let title = '';
  const headings: DocHeading[] = [];
  const seenHeadingIds = new Map<string, number>();
  let inFence = false;

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith('```') || trimmed.startsWith('~~~')) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (!match) continue;

    const level = match[1].length;
    const headingText = stripMarkdownForSummary(match[2]);
    if (level === 1 && !title) {
      title = headingText;
    }

    const baseId = slugifyHeading(headingText) || `heading-${headings.length}`;
    const prevCount = seenHeadingIds.get(baseId) || 0;
    const id = prevCount === 0 ? baseId : `${baseId}-${prevCount + 1}`;
    seenHeadingIds.set(baseId, prevCount + 1);

    headings.push({ id, text: headingText, level });
  }

  if (!title) {
    title = path.basename(filePath, '.md');
  }

  // Find summary: first non-heading, non-code, non-table, non-empty paragraph line
  let summary = '';
  inFence = false;
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('```') || trimmed.startsWith('~~~')) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    if (
      trimmed &&
      !trimmed.startsWith('#') &&
      !trimmed.startsWith('---') &&
      !trimmed.startsWith('<') &&
      !trimmed.startsWith('![') &&
      !trimmed.startsWith('|') &&
      !trimmed.startsWith('>')
    ) {
      summary = stripMarkdownForSummary(trimmed).slice(0, 220);
      if (summary) break;
    }
  }

  const cleanSlug = relativePath.replace(/\\/g, '/').replace(/\.md$/, '');
  const id = `${lang}-${cleanSlug.replace(/\//g, '-')}`;

  return {
    id,
    slug: cleanSlug,
    lang,
    category,
    title,
    summary,
    content: raw,
    headings,
    filePath: path.relative(process.cwd(), filePath).replace(/\\/g, '/'),
  };
}

function walkDir(dir: string, cb: (file: string, rel: string) => void, base = dir) {
  if (!fs.existsSync(dir)) return;
  const items = fs.readdirSync(dir).sort();
  for (const item of items) {
    const full = path.join(dir, item);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      walkDir(full, cb, base);
    } else {
      cb(full, path.relative(base, full));
    }
  }
}

export function extractDocs(): DocEntry[] {
  const docs: DocEntry[] = [];
  const baseDir = path.resolve(process.cwd(), 'repo_data/docs');

  const langDirs: { dirName: string; lang: AppLang }[] = [
    { dirName: 'fa', lang: 'fa' },
    { dirName: 'en', lang: 'en' },
    { dirName: 'prs-af', lang: 'prs-af' },
    { dirName: 'tg', lang: 'tg' },
  ];

  for (const item of langDirs) {
    const fullDir = path.join(baseDir, item.dirName);
    walkDir(fullDir, (f, rel) => {
      if (!f.endsWith('.md')) return;
      const normRel = rel.replace(/\\/g, '/');
      let cat: DocCategory = 'getting-started';
      if (normRel.startsWith('tutorials/')) cat = 'tutorials';
      else if (normRel.startsWith('guides/')) cat = 'guides';
      else if (normRel.startsWith('api/')) cat = 'api';
      docs.push(parseDocFile(f, item.lang, cat, normRel));
    });
  }

  // English-only engineering/development docs
  const devDir = path.join(baseDir, 'development');
  walkDir(devDir, (f, rel) => {
    if (!f.endsWith('.md')) return;
    const normRel = rel.replace(/\\/g, '/');
    docs.push(parseDocFile(f, 'en', 'development', `development/${normRel}`));
  });

  // Map multilingual counterparts across fa, en, prs-af, tg
  for (const doc of docs) {
    const counterparts: Partial<Record<AppLang, string>> = {};
    const matchingDocs = docs.filter((d) => d.slug === doc.slug && d.id !== doc.id);
    for (const match of matchingDocs) {
      counterparts[match.lang] = match.slug;
    }
    doc.counterparts = counterparts;

    if (doc.lang === 'en') {
      doc.counterpartSlug = counterparts.fa || counterparts['prs-af'] || counterparts.tg;
    } else {
      doc.counterpartSlug = counterparts.en || counterparts.fa;
    }
  }

  return docs;
}

export function parseChangelog(): ReleaseEntry[] {
  const changelogPath = path.resolve(process.cwd(), 'repo_data/CHANGELOG.md');
  if (!fs.existsSync(changelogPath)) return [];
  const text = fs.readFileSync(changelogPath, 'utf-8').replace(/\r\n/g, '\n');

  const sections = text.split(/(?=## \[\d+\.\d+\.\d+\])/g);
  const releases: ReleaseEntry[] = [];

  const extractSectionList = (section: string, heading: string): string[] => {
    const regex = new RegExp(`### ${heading}\\s*\\n([\\s\\S]*?)(?=\\n### |\\n---|\\n## \\[|$)`);
    const match = section.match(regex);
    if (!match) return [];
    const lines = match[1].split('\n');
    const items: string[] = [];
    for (const rawLine of lines) {
      const trimmed = rawLine.trim();
      if (trimmed.startsWith('- ')) {
        items.push(trimmed.slice(2).trim());
      } else if (trimmed && items.length > 0 && !trimmed.startsWith('#')) {
        items[items.length - 1] += ` ${trimmed}`;
      }
    }
    return items;
  };

  for (const section of sections) {
    const headerMatch = section.match(/## \[(\d+\.\d+\.\d+)\](?:\s*-\s*(\d{4}-\d{2}-\d{2}))?/);
    if (!headerMatch) continue;

    releases.push({
      version: headerMatch[1],
      date: headerMatch[2] || '',
      fixed: extractSectionList(section, 'Fixed'),
      added: extractSectionList(section, 'Added'),
      changed: [
        ...extractSectionList(section, 'Changed'),
        ...extractSectionList(section, 'Improved'),
        ...extractSectionList(section, 'GUI'),
        ...extractSectionList(section, 'Compatibility'),
      ],
      security: extractSectionList(section, 'Security'),
      documentation: extractSectionList(section, 'Documentation'),
      packaging: [
        ...extractSectionList(section, 'Packaging'),
        ...extractSectionList(section, 'Testing'),
      ],
      removed: extractSectionList(section, 'Removed'),
      raw: section.trim(),
    });
  }

  return releases;
}

export function parsePyprojectData() {
  const pyprojectPath = path.resolve(process.cwd(), 'repo_data/pyproject.toml');
  if (!fs.existsSync(pyprojectPath)) {
    throw new Error(`Missing required source metadata file: ${pyprojectPath}`);
  }
  const content = fs.readFileSync(pyprojectPath, 'utf-8');
  const parsed = parse(content) as Record<string, any>;
  const project = parsed.project;
  if (!project || !project.version || !project.name) {
    throw new Error('repo_data/pyproject.toml is missing required [project].name or [project].version');
  }
  const authors = Array.isArray(project.authors) ? project.authors : [];
  const primaryAuthor = authors[0] || {};

  return {
    name: String(project.name),
    version: String(project.version),
    description: String(
      project.description || 'A production-grade pure Python library for Persian data infrastructure.'
    ),
    author: String(primaryAuthor.name || 'Ali Kamrani'),
    authorEmail: String(primaryAuthor.email || ''),
    license:
      typeof project.license === 'object'
        ? String(project.license.text || 'MIT')
        : String(project.license || 'MIT'),
    pythonRequirement: String(project['requires-python'] || '>=3.10'),
    repository: 'https://github.com/MRThugh/ParsiKit',
  };
}

function main() {
  const docs = extractDocs();
  const releases = parseChangelog();
  const project = parsePyprojectData();

  if (docs.length === 0) {
    throw new Error('No documentation files found in repo_data/docs! Run npm run sync:upstream first.');
  }

  fs.mkdirSync(path.resolve(process.cwd(), 'src/data'), { recursive: true });

  // 1. Write src/data/repoMetadata.ts
  const repoMetadataCode = `/**
 * AUTO-GENERATED FROM REPOSITORY SOURCE OF TRUTH
 * Source: repo_data/pyproject.toml parsed with smol-toml, repo_data/CHANGELOG.md, repo_data/LICENSE
 */

export interface RepoMetadata {
  name: string;
  version: string;
  description: string;
  author: string;
  authorEmail: string;
  license: string;
  pythonRequirement: string;
  repository: string;
  documentationUrl: string;
  pyPiUrl: string;
  totalDocs: number;
  latestReleaseDate: string;
}

export const REPO_METADATA: RepoMetadata = {
  name: ${JSON.stringify(project.name)},
  version: ${JSON.stringify(project.version)},
  description: ${JSON.stringify(project.description)},
  author: ${JSON.stringify(project.author)},
  authorEmail: ${JSON.stringify(project.authorEmail)},
  license: ${JSON.stringify(project.license)},
  pythonRequirement: ${JSON.stringify(project.pythonRequirement)},
  repository: ${JSON.stringify(project.repository)},
  documentationUrl: 'https://github.com/MRThugh/ParsiKit#readme',
  pyPiUrl: 'https://pypi.org/project/parsikit/',
  totalDocs: ${docs.length},
  latestReleaseDate: ${JSON.stringify(releases[0]?.date || '')},
};
`;
  fs.writeFileSync(path.resolve(process.cwd(), 'src/data/repoMetadata.ts'), repoMetadataCode);

  // 2. Write src/data/changelogData.ts
  const changelogCode = `/**
 * AUTO-GENERATED FROM REPOSITORY CHANGELOG.md
 */

export interface ReleaseEntry {
  version: string;
  date: string;
  fixed: string[];
  added: string[];
  changed: string[];
  security?: string[];
  documentation?: string[];
  packaging?: string[];
  removed?: string[];
  raw: string;
}

export const RELEASES_DATA: ReleaseEntry[] = ${JSON.stringify(releases, null, 2)};
`;
  fs.writeFileSync(path.resolve(process.cwd(), 'src/data/changelogData.ts'), changelogCode);

  // 3. Write src/data/docsManifest.ts
  const docsManifestCode = `/**
 * AUTO-GENERATED FROM REPOSITORY DOCS
 * Count: ${docs.length} documents
 */

export interface DocHeading {
  id: string;
  text: string;
  level: number;
}

export interface DocEntry {
  id: string;
  slug: string;
  lang: 'fa' | 'en' | 'prs-af' | 'tg';
  category: 'getting-started' | 'tutorials' | 'guides' | 'api' | 'development';
  title: string;
  summary: string;
  content: string;
  headings: DocHeading[];
  counterpartSlug?: string;
  counterparts?: Partial<Record<'fa' | 'en' | 'prs-af' | 'tg', string>>;
  filePath: string;
}

export const ALL_DOCS: DocEntry[] = ${JSON.stringify(docs, null, 2)};
`;
  fs.writeFileSync(path.resolve(process.cwd(), 'src/data/docsManifest.ts'), docsManifestCode);

  const siteUrl = getVerifiedSiteUrl();
  const basePath = getDeploymentBasePath();

  // Keep source public/ free of static sitemap (generated dynamically in scripts/prerender.ts)
  const publicSitemap = path.resolve(process.cwd(), 'public/sitemap.xml');
  if (fs.existsSync(publicSitemap)) {
    fs.unlinkSync(publicSitemap);
  }

  const robotsTxt = `# ParsiKit robots.txt\nUser-agent: *\nAllow: /\n`;
  fs.writeFileSync(path.resolve(process.cwd(), 'public/robots.txt'), robotsTxt);

  // Generate public/docs.json for lightweight indexing
  const docsIndex = docs.map((d) => ({
    slug: d.slug,
    lang: d.lang,
    category: d.category,
    title: d.title,
    summary: d.summary,
    url: siteUrl
      ? `${siteUrl}${basePath}/${d.lang}/docs/${d.slug}`
      : `${basePath}/${d.lang}/docs/${d.slug}`,
  }));
  fs.writeFileSync(path.resolve(process.cwd(), 'public/docs.json'), JSON.stringify(docsIndex, null, 2));

  console.log(`Successfully generated manifest with ${docs.length} docs and ${releases.length} releases (v${project.version})!`);
}

if (process.argv[1] && process.argv[1].endsWith('build-docs-manifest.ts')) {
  main();
}
