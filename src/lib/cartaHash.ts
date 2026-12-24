/** `#carta-<id>` -> section id when it is one of `validIds`; null for anything else. */
export function parseCartaHash(hash: string, validIds: readonly string[]): string | null {
  const prefix = '#carta-';
  if (!hash.startsWith(prefix)) return null;
  const id = hash.slice(prefix.length);
  return validIds.includes(id) ? id : null;
}
