// Inside a Markdown table cell a wiki-link's `|` must be written `\|` (as Obsidian requires),
// or the pipe ends the cell: `| [[note\|Label]] |`. The ref regexes stop the target and the
// fragment at `|`, so the escape's backslash lands at the end of whichever part precedes the
// separator. This moves it back into the separator. Exactly one backslash belongs to the
// escape — markdown-it's table splitter consumes exactly one too.
export type PipeSeparator = '|' | '\\|';

export function unescapePipe(
  target: string,
  fragment: string | undefined,
  hasPipe: boolean,
): { target: string; fragment: string | undefined; pipe?: PipeSeparator } {
  if (!hasPipe) return { target, fragment };
  if (fragment !== undefined) {
    if (!fragment.endsWith('\\')) return { target, fragment, pipe: '|' };
    return { target, fragment: fragment.slice(0, -1), pipe: '\\|' };
  }
  if (!target.endsWith('\\')) return { target, fragment, pipe: '|' };
  return { target: target.slice(0, -1), fragment, pipe: '\\|' };
}
