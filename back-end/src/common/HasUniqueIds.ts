export function HasUniqueIds(items: readonly { id: string }[]): boolean {
    const ids = items.map((item) => item.id);
    return new Set(ids).size === ids.length;
}
