import React from 'react';
import { Calendar, Wrench, PlusCircle, CheckCircle, ShieldCheck, BookOpen, Package, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RELEASES_DATA } from '../data/changelogData';
import { getTranslations } from '../i18n/translations';

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={key++} className="font-semibold text-[var(--text-primary)]">
          {renderInlineMarkdown(token.slice(2, -2))}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={key++}
          dir="ltr"
          className="pk-inline-code font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-[var(--background-secondary)] text-[var(--text-primary)]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export function ChangelogView() {
  const { lang, isRtl } = useApp();
  const t = getTranslations(lang);

  const sectionLabels = {
    security:
      lang === 'fa' || lang === 'prs-af'
        ? 'امنیت و سخت‌سازی'
        : lang === 'tg'
        ? 'Амният'
        : 'Security',
    documentation:
      lang === 'fa' || lang === 'prs-af'
        ? 'مستندات'
        : lang === 'tg'
        ? 'Ҳуҷҷатҳо'
        : 'Documentation',
    packaging:
      lang === 'fa' || lang === 'prs-af'
        ? 'تست و بسته‌بندی'
        : lang === 'tg'
        ? 'Санҷиш ва бастабандӣ'
        : 'Testing & Packaging',
    removed:
      lang === 'fa' || lang === 'prs-af'
        ? 'حذف‌شده'
        : lang === 'tg'
        ? 'Нестшуда'
        : 'Removed',
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      {/* Header */}
      <div className="mb-12">
        <div
          className={`text-xs font-semibold text-[var(--primary)] mb-2 ${
            isRtl ? '' : 'font-mono uppercase tracking-wider'
          }`}
        >
          {t.changelog.title}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] tracking-tight mb-4">
          {t.changelog.title}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {t.changelog.subtitle}
        </p>
      </div>

      {/* Releases Timeline */}
      <div className="space-y-6">
        {RELEASES_DATA.map((release, idx) => {
          const isLatest = idx === 0;
          const sections = [
            {
              key: 'security',
              items: release.security || [],
              label: sectionLabels.security,
              icon: ShieldCheck,
              color: 'text-[var(--success)]',
            },
            {
              key: 'fixed',
              items: release.fixed || [],
              label: t.changelog.fixed,
              icon: Wrench,
              color: 'text-[var(--warning)]',
            },
            {
              key: 'added',
              items: release.added || [],
              label: t.changelog.added,
              icon: PlusCircle,
              color: 'text-[var(--primary)]',
            },
            {
              key: 'changed',
              items: release.changed || [],
              label: t.changelog.changed,
              icon: CheckCircle,
              color: 'text-[var(--accent)]',
            },
            {
              key: 'packaging',
              items: release.packaging || [],
              label: sectionLabels.packaging,
              icon: Package,
              color: 'text-[var(--text-secondary)]',
            },
            {
              key: 'documentation',
              items: release.documentation || [],
              label: sectionLabels.documentation,
              icon: BookOpen,
              color: 'text-[var(--primary)]',
            },
            {
              key: 'removed',
              items: release.removed || [],
              label: sectionLabels.removed,
              icon: Trash2,
              color: 'text-[var(--error)]',
            },
          ].filter((s) => s.items.length > 0);

          return (
            <article
              key={release.version}
              className={`p-6 sm:p-8 rounded-2xl border bg-[var(--surface)] transition-colors ${
                isLatest ? 'border-[var(--primary)]/40' : 'border-[var(--border)]'
              }`}
            >
              {/* Release Header */}
              <div className="flex items-baseline justify-between mb-6 flex-wrap gap-2 pb-4 border-b border-[var(--border)]">
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <h2
                    className="text-2xl font-bold font-mono text-[var(--text-primary)] tabular-nums"
                    dir="ltr"
                  >
                    v{release.version}
                  </h2>
                  {isLatest && (
                    <span
                      className={`text-xs text-[var(--success)] font-medium ${
                        isRtl ? '' : 'font-mono'
                      }`}
                    >
                      · {t.changelog.latestBadge}
                    </span>
                  )}
                </div>

                {release.date && (
                  <div
                    className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-mono tabular-nums"
                    dir="ltr"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{release.date}</span>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <div key={section.key}>
                      <div
                        className={`flex items-center gap-2 text-xs font-semibold ${section.color} mb-3 ${
                          isRtl ? '' : 'uppercase tracking-wider'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{section.label}</span>
                      </div>
                      <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                        {section.items.map((item, iIdx) => (
                          <li key={iIdx} className="flex items-start gap-2.5 min-w-0" dir="ltr">
                            <span className={`${section.color} mt-0.5 select-none shrink-0`}>•</span>
                            <span className="leading-relaxed min-w-0 flex-1 break-words [overflow-wrap:anywhere] text-left">
                              {renderInlineMarkdown(item)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
