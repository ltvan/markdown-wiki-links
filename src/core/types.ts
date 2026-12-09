import type { PipeSeparator } from './parser/escapedPipe';

export type ParsedRef = {
  kind: 'link' | 'embed';
  target: string;
  fragment?: string;
  display?: string;
  sizeHint?: string;
  // The separator before display/sizeHint as written: `\|` inside a table cell. Absent when
  // there is no separator; rewriting keeps it so the link stays in its cell.
  pipe?: PipeSeparator;
  range: { start: number; end: number };
};

// `text`/`slug` are footnote-free: what links match and what completion offers.
export type Heading = { text: string; slug: string; line: number; level: number };
export type BlockId = { id: string; line: number; kind: 'suffix' | 'standalone' };
export type IndexEntry = { fsPath: string; relPath: string; baseNoExt: string };
export type ResolvedTarget = { fsPath: string; line?: number };
