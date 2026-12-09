export function FilterPanel() {
  return (
    <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-bold text-slate-950">Filters</h2>
      <label className="mt-4 flex items-center gap-3 text-sm font-medium text-slate-600">
        <input type="checkbox" className="size-4 accent-indigo-600" /> Remote
      </label>
      <label className="mt-3 flex items-center gap-3 text-sm font-medium text-slate-600">
        <input type="checkbox" className="size-4 accent-indigo-600" /> Full-time
      </label>
    </aside>
  );
}
