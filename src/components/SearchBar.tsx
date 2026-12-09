export function SearchBar({
  defaultValue = "",
  preservedParams = {},
}: {
  defaultValue?: string;
  preservedParams?: Record<string, string | undefined>;
}) {
  return (
    <form method="get" className="flex flex-col gap-3 sm:flex-row">
      {Object.entries(preservedParams).map(([name, value]) =>
        value ? <input key={name} type="hidden" name={name} value={value} /> : null,
      )}
      <label className="sr-only" htmlFor="job-search">Search jobs</label>
      <input
        id="job-search"
        name="q"
        defaultValue={defaultValue}
        placeholder="Job title, skills, or company"
        className="h-12 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-950 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
      />
      <button type="submit" className="h-12 rounded-lg bg-indigo-600 px-6 font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
        Search jobs
      </button>
    </form>
  );
}
