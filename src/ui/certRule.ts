/** The certificate `dir` steps from `id` in `list`, round and round; the first when `id` is not in it. */
export function certStep<T extends { id: string }>(list: T[], id: string, dir: 1 | -1): T | undefined {
  if (list.length === 0) return undefined;
  const at = list.findIndex((c) => c.id === id);
  if (at < 0) return list[0];
  return list[(at + dir + list.length) % list.length];
}
