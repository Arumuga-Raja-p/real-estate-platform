// Shared by every filter/sort/pagination control: builds the next query
// string from the current one. Changing any real filter resets `page` back
// to 1 - staying on page 4 of a now-different result set would be
// confusing, and matches how 99acres/NoBroker filters behave.
export function buildSearchQuery(
  current: URLSearchParams,
  updates: Record<string, string | number | undefined>,
  options: { resetPage?: boolean } = { resetPage: true }
): string {
  const next = new URLSearchParams(current.toString());

  for (const [key, value] of Object.entries(updates)) {
    if (value === undefined || value === "") {
      next.delete(key);
    } else {
      next.set(key, String(value));
    }
  }

  if (options.resetPage && !("page" in updates)) {
    next.delete("page");
  }

  return next.toString();
}
