import type { ArticleBlock } from '@/lib/types';

/**
 * Plain-text editing format for article bodies:
 *   blank line   → new paragraph
 *   "## text"    → sub-heading
 *   "> text"     → pull quote
 *   "[image: ID]" → keeps the existing image block with that shot ID
 */
export const bodyToText = (blocks: ArticleBlock[]): string =>
  blocks
    .map((b) => {
      if (b.type === 'h2') return `## ${b.text}`;
      if (b.type === 'quote') return `> ${b.text}`;
      if (b.type === 'image') return `[image: ${b.media.shotId}]`;
      return b.text;
    })
    .join('\n\n');

export const textToBody = (text: string, previous: ArticleBlock[] = []): ArticleBlock[] => {
  const images = new Map(previous.filter((b) => b.type === 'image').map((b) => [b.type === 'image' ? b.media.shotId : '', b]));
  return text
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .map((chunk) => chunk.trim().replace(/\s*\n\s*/g, ' '))
    .filter(Boolean)
    .flatMap((chunk): ArticleBlock[] => {
      const image = /^\[(?:image|görsel):\s*([^\]]+)\]$/i.exec(chunk);
      if (image) {
        const kept = images.get(image[1]!.trim());
        return kept ? [kept] : [];
      }
      if (chunk.startsWith('## ')) return [{ type: 'h2', text: chunk.slice(3).trim() }];
      if (chunk.startsWith('> ')) return [{ type: 'quote', text: chunk.slice(2).trim() }];
      return [{ type: 'p', text: chunk }];
    });
};

/** Paragraph lists (product stories): blank line separated. */
export const listToText = (items: string[] | undefined) => (items ?? []).join('\n\n');
export const textToList = (text: string) =>
  text
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .map((s) => s.trim().replace(/\s*\n\s*/g, ' '))
    .filter(Boolean);

/** One item per line (product functions). */
export const textToLines = (text: string) =>
  text
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
