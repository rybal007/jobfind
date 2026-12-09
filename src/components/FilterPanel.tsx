type FilterPanelProps = {
  query?: string;
  category?: string;
  remote?: boolean;
  fullTime?: boolean;
  partTime?: boolean;
  hourly?: boolean;
  project?: boolean;
  minSalary?: string;
  maxSalary?: string;
};

export function FilterPanel(props: FilterPanelProps) {
  const filters = [
    ["remote", "Remote", props.remote],
    ["fullTime", "Full-time", props.fullTime],
    ["partTime", "Part-time", props.partTime],
    ["hourly", "Hourly", props.hourly],
    ["project", "Per project", props.project],
  ] as const;

  return (
    <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <form method="get">
        {props.query && <input type="hidden" name="q" value={props.query} />}
        {props.category && <input type="hidden" name="category" value={props.category} />}
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-slate-950">Filters</h2>
          <a href="/jobs" className="text-xs font-bold text-indigo-700 hover:text-indigo-800">Clear</a>
        </div>

        <fieldset className="mt-4">
          <legend className="mb-2 text-xs font-bold uppercase text-slate-500">Work type</legend>
          <div className="grid gap-3">
            {filters.map(([name, label, checked]) => (
              <label key={name} className="flex items-center gap-3 text-sm font-medium text-slate-600">
                <input
                  type="checkbox"
                  name={name}
                  value="1"
                  defaultChecked={checked}
                  className="size-4 accent-indigo-600"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-5">
          <legend className="mb-2 text-xs font-bold uppercase text-slate-500">Hourly price range</legend>
          <div className="grid grid-cols-2 gap-2">
            <label className="text-xs font-medium text-slate-500">
              Min
              <input
                name="minSalary"
                type="number"
                min="0"
                step="1"
                defaultValue={props.minSalary}
                placeholder="$20"
                className="mt-1 h-10 w-full rounded-md border border-slate-300 px-2 text-sm text-slate-900"
              />
            </label>
            <label className="text-xs font-medium text-slate-500">
              Max
              <input
                name="maxSalary"
                type="number"
                min="0"
                step="1"
                defaultValue={props.maxSalary}
                placeholder="$150"
                className="mt-1 h-10 w-full rounded-md border border-slate-300 px-2 text-sm text-slate-900"
              />
            </label>
          </div>
        </fieldset>

        <button
          type="submit"
          className="mt-5 h-10 w-full rounded-lg bg-indigo-600 text-sm font-bold text-white transition hover:bg-indigo-700"
        >
          Apply filters
        </button>
      </form>
    </aside>
  );
}
