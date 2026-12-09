// Decide whether a workspace-relative path lives inside an excluded folder, and build the
// findFiles exclude glob from the same folder list. Pure: no I/O, no vscode.

// The code fallback for `wikiLinks.index.excludeFolders`; must equal the package.json default
// (a unit test pins this). VCS metadata, JS vendor trees, and Python virtualenvs/bytecode —
// a venv's packages ship LICENSE.md/README.md files that would otherwise flood completion.
export const DEFAULT_EXCLUDED_FOLDERS: readonly string[] = [
  '.git',
  'node_modules',
  '.hg',
  '.svn',
  '.bzr',
  'bower_components',
  '.venv',
  'venv',
  '__pycache__',
];

export function isExcludedPath(relPath: string, excludedFolders: string[]): boolean {
  if (excludedFolders.length === 0) return false;
  const set = new Set(excludedFolders);
  return relPath.split(/[\\/]/).some((segment) => set.has(segment));
}

export function buildExcludeGlob(excludedFolders: string[]): string | undefined {
  const cleaned = excludedFolders.map((f) => f.trim()).filter((f) => f !== '');
  if (cleaned.length === 0) return undefined;
  if (cleaned.length === 1) return `**/${cleaned[0]}/**`;
  return `**/{${cleaned.join(',')}}/**`;
}
