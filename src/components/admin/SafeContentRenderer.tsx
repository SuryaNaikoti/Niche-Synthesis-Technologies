import type { ReactNode } from 'react';
import { parseSafeBlocks } from '../../lib/cms/content';
import { getSafeExternalUrl } from '../../lib/security';

/**
 * Safely renders inline **bold**, `code`, and [label](url) tokens as React nodes.
 * Zero dangerouslySetInnerHTML. External URLs are validated with getSafeExternalUrl().
 */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${idx}`} className="font-semibold text-[#DEDBC8]">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${idx}`}
          className="rounded bg-[#1A1A1A] border border-[#2C2C2C] px-1.5 py-0.5 text-[0.88em] font-mono text-[#DEDBC8]"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const label = linkMatch[1];
        const rawHref = linkMatch[2].trim();
        const isInternal = rawHref.startsWith('/') && !rawHref.startsWith('//');
        const safeExternal = isInternal ? null : getSafeExternalUrl(rawHref);
        if (isInternal) {
          nodes.push(
            <a
              key={`${keyPrefix}-l-${idx}`}
              href={rawHref}
              className="underline decoration-[#DEDBC8]/40 underline-offset-4 hover:decoration-[#DEDBC8] text-[#DEDBC8] transition-colors"
            >
              {label}
            </a>,
          );
        } else if (safeExternal) {
          nodes.push(
            <a
              key={`${keyPrefix}-l-${idx}`}
              href={safeExternal}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#DEDBC8]/40 underline-offset-4 hover:decoration-[#DEDBC8] text-[#DEDBC8] transition-colors"
            >
              {label}
            </a>,
          );
        } else {
          nodes.push(label);
        }
      } else {
        nodes.push(token);
      }
    }
    lastIndex = match.index + token.length;
    idx++;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function SafeContentRenderer({ content }: { content: string }) {
  const blocks = parseSafeBlocks(content || '');

  if (blocks.length === 0) {
    return <p className="text-sm text-[#7D7B72] italic">No article content yet.</p>;
  }

  return (
    <div className="space-y-6 text-[#C9C6B8] leading-[1.8] text-[16px]">
      {blocks.map((block, index) => {
        const key = `blk-${index}`;
        switch (block.type) {
          case 'h2':
            return (
              <h2
                key={key}
                id={block.id}
                className="scroll-mt-28 pt-6 text-2xl md:text-3xl font-bold tracking-tight text-[#DEDBC8]"
              >
                {block.text}
              </h2>
            );
          case 'h3':
            return (
              <h3
                key={key}
                id={block.id}
                className="scroll-mt-28 pt-3 text-xl md:text-2xl font-semibold tracking-tight text-[#DEDBC8]"
              >
                {block.text}
              </h3>
            );
          case 'blockquote':
            return (
              <blockquote
                key={key}
                className="border-l-2 border-[#DEDBC8]/40 pl-5 py-1 italic font-serif text-xl text-[#DEDBC8]/90"
              >
                {renderInline(block.text, key)}
              </blockquote>
            );
          case 'ul':
            return (
              <ul key={key} className="list-disc pl-6 space-y-2 marker:text-[#7D7B72]">
                {block.items.map((item, idx) => (
                  <li key={`${key}-li-${idx}`}>{renderInline(item, `${key}-li-${idx}`)}</li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol key={key} className="list-decimal pl-6 space-y-2 marker:text-[#7D7B72]">
                {block.items.map((item, idx) => (
                  <li key={`${key}-li-${idx}`}>{renderInline(item, `${key}-li-${idx}`)}</li>
                ))}
              </ol>
            );
          case 'code':
            return (
              <pre
                key={key}
                className="overflow-x-auto rounded-lg border border-[#262626] bg-[#0B0B0B] p-4 text-xs md:text-sm font-mono leading-relaxed text-[#DEDBC8]"
              >
                <code>{block.text}</code>
              </pre>
            );
          case 'p':
            return <p key={key}>{renderInline(block.text, key)}</p>;
        }
      })}
    </div>
  );
}
