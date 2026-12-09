import { buildFenceMask, isMasked, FenceMask } from '../fenceMask';
import { ParsedRef } from '../types';

import { unescapePipe } from './escapedPipe';

// The fragment accepts a paired [..] as plain text (one nesting level), mirroring linkParser.
const EMBED_RE =
  /!\[\[(?<target>[^[\]|#\r\n]+)(?:#(?<fragment>(?:[^[\]|\r\n]|\[[^[\]|\r\n]*\])+))?(?:\|(?<sizeHint>[^[\]\r\n]+))?\]\]/g;

// `mask` may be supplied by callers that also run parseLinks on the same text, so the fence
// mask is built once per document rather than once per parser.
export function parseEmbeds(text: string, mask: FenceMask = buildFenceMask(text)): ParsedRef[] {
  const refs: ParsedRef[] = [];
  for (const m of text.matchAll(EMBED_RE)) {
    const start = m.index ?? 0;
    if (isMasked(mask, start)) continue;
    const g = m.groups as { target: string; fragment?: string; sizeHint?: string };
    // `![[img.png\\|100]]` (escaped pipe, as written in a table) leaves `\\` on the target/fragment.
    const { target, fragment, pipe } = unescapePipe(g.target, g.fragment, g.sizeHint !== undefined);
    // An embed needs a target (`![[|100]]` never matches); `![[\\|100]]` must not become one
    // that points at the file itself.
    if (target.trim() === '') continue;
    refs.push({
      kind: 'embed',
      target: target.trim(),
      fragment: fragment?.trim(),
      sizeHint: g.sizeHint?.trim(),
      pipe,
      range: { start, end: start + m[0].length },
    });
  }
  return refs;
}
