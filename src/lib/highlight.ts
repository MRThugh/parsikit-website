/**
 * Lightweight, zero-dependency, XSS-safe syntax highlighter for ParsiKit.
 * Designed strictly for Python, Bash/Shell, JSON, and TOML code snippets.
 * Escapes HTML prior to tokenization and avoids splitting arbitrary HTML markup.
 */

export interface HighlightToken {
  type: 'plain' | 'comment' | 'string' | 'keyword' | 'number' | 'decorator' | 'prompt';
  value: string;
}

const PYTHON_KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break',
  'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally',
  'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal',
  'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield',
]);

const BASH_KEYWORDS = new Set([
  'pip', 'pip3', 'python', 'python3', 'pytest', 'git', 'cd', 'export', 'source',
  'venv', 'poetry', 'uv', 'docker', 'curl', 'npm', 'npx', 'echo', 'mkdir',
]);

export function escapeHtmlForCode(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function tokenizePython(code: string): HighlightToken[] {
  const tokens: HighlightToken[] = [];
  const regex =
    /(#[^\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z_][A-Za-z0-9_.]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'plain', value: code.slice(lastIndex, match.index) });
    }

    const raw = match[0];
    if (raw.startsWith('#')) {
      tokens.push({ type: 'comment', value: raw });
    } else if (raw.startsWith('"') || raw.startsWith("'")) {
      tokens.push({ type: 'string', value: raw });
    } else if (raw.startsWith('@')) {
      tokens.push({ type: 'decorator', value: raw });
    } else if (/^\d/.test(raw)) {
      tokens.push({ type: 'number', value: raw });
    } else if (PYTHON_KEYWORDS.has(raw)) {
      tokens.push({ type: 'keyword', value: raw });
    } else {
      tokens.push({ type: 'plain', value: raw });
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < code.length) {
    tokens.push({ type: 'plain', value: code.slice(lastIndex) });
  }

  return tokens;
}

function tokenizeBash(code: string): HighlightToken[] {
  const tokens: HighlightToken[] = [];
  const lines = code.split('\n');

  lines.forEach((line, idx) => {
    if (idx > 0) tokens.push({ type: 'plain', value: '\n' });
    const trimmed = line.trimStart();
    if (trimmed.startsWith('#')) {
      tokens.push({ type: 'comment', value: line });
      return;
    }

    let rest = line;
    const promptMatch = rest.match(/^(\s*\$\s+)/);
    if (promptMatch) {
      tokens.push({ type: 'prompt', value: promptMatch[1] });
      rest = rest.slice(promptMatch[1].length);
    }

    const regex = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[^\n]*|\s--?[A-Za-z0-9-]+|\b[A-Za-z0-9_]+\b)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(rest)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ type: 'plain', value: rest.slice(lastIndex, match.index) });
      }
      const raw = match[0];
      if (raw.startsWith('#')) {
        tokens.push({ type: 'comment', value: raw });
      } else if (raw.startsWith('"') || raw.startsWith("'")) {
        tokens.push({ type: 'string', value: raw });
      } else if (raw.trimStart().startsWith('-')) {
        tokens.push({ type: 'decorator', value: raw });
      } else if (BASH_KEYWORDS.has(raw)) {
        tokens.push({ type: 'keyword', value: raw });
      } else {
        tokens.push({ type: 'plain', value: raw });
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < rest.length) {
      tokens.push({ type: 'plain', value: rest.slice(lastIndex) });
    }
  });

  return tokens;
}

function tokenizeJson(code: string): HighlightToken[] {
  const tokens: HighlightToken[] = [];
  const regex = /("(?:\\.|[^"\\])*"(?:\s*:)?|\b(?:true|false|null)\b|-?\b\d+(?:\.\d+)?\b)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'plain', value: code.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('"') && raw.endsWith(':')) {
      tokens.push({ type: 'keyword', value: raw.slice(0, -1) });
      tokens.push({ type: 'plain', value: ':' });
    } else if (raw.startsWith('"')) {
      tokens.push({ type: 'string', value: raw });
    } else if (/^-?\d/.test(raw)) {
      tokens.push({ type: 'number', value: raw });
    } else {
      tokens.push({ type: 'decorator', value: raw });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < code.length) {
    tokens.push({ type: 'plain', value: code.slice(lastIndex) });
  }
  return tokens;
}

export function tokenizeCode(code: string, language?: string): HighlightToken[] {
  const lang = (language || '').toLowerCase().trim();
  if (lang === 'python' || lang === 'py' || lang === 'python3') {
    return tokenizePython(code);
  }
  if (lang === 'bash' || lang === 'sh' || lang === 'shell' || lang === 'console' || lang === 'zsh') {
    return tokenizeBash(code);
  }
  if (lang === 'json') {
    return tokenizeJson(code);
  }
  return [{ type: 'plain', value: code }];
}

const TOKEN_CLASS_MAP: Record<HighlightToken['type'], string> = {
  plain: '',
  comment: 'pk-tok-comment',
  string: 'pk-tok-string',
  keyword: 'pk-tok-keyword',
  number: 'pk-tok-number',
  decorator: 'pk-tok-decorator',
  prompt: 'pk-tok-prompt',
};

export function highlightCodeToHtml(code: string, language?: string): string {
  const lang = (language || '').toLowerCase().trim();
  if (!['python', 'py', 'python3', 'bash', 'sh', 'shell', 'console', 'zsh', 'json'].includes(lang)) {
    return escapeHtmlForCode(code);
  }

  return tokenizeCode(code, lang)
    .map((tok) => {
      const escaped = escapeHtmlForCode(tok.value);
      const cls = TOKEN_CLASS_MAP[tok.type];
      return cls ? `<span class="${cls}">${escaped}</span>` : escaped;
    })
    .join('');
}

export function getTokenClassName(type: HighlightToken['type']): string {
  return TOKEN_CLASS_MAP[type];
}
