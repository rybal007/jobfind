export function FilterPanel() {
  return (
    <aside className="rounded-lg border border-zinc-200 p-4">
      <h2 className="font-semibold">Filters</h2>
      <label className="mt-4 flex items-center gap-2 text-sm">
        <input type="checkbox" /> Remote
      </label>
      <label className="mt-3 flex items-center gap-2 text-sm">
        <input type="checkbox" /> Full-time
      </label>
    </aside>
  );
}
