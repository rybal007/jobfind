import { getJobs } from "@/actions/jobs";
import { SearchBar } from "@/components/SearchBar";
import { FilterPanel } from "@/components/FilterPanel";
import { JobCard } from "@/components/JobCard";

export const instant = false;

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string | string[];
    remote?: string;
    fullTime?: string;
    partTime?: string;
    hourly?: string;
    project?: string;
    minSalary?: string;
    maxSalary?: string;
    category?: string;
  }>;
}) {
  const params = await searchParams;
  const query = Array.isArray(params.q) ? params.q[0] : params.q;
  const minSalary = params.minSalary ? Number(params.minSalary) : undefined;
  const maxSalary = params.maxSalary ? Number(params.maxSalary) : undefined;
  const workTypes = [
    params.remote ? "Remote" : null,
    params.fullTime ? "Full-time" : null,
    params.partTime ? "Part-time" : null,
    params.hourly ? "Hourly" : null,
    params.project ? "Per project" : null,
  ].filter((value): value is string => value !== null);
  const category = params.category?.trim() || "";
  const jobs = await getJobs({ query, category, workTypes, minSalary, maxSalary });

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase text-indigo-600">Explore opportunities</p>
        <h1 className="mt-2 text-balance text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">Find a remote job</h1>
      </div>
      <div className="mt-7">
        <SearchBar
          defaultValue={query}
          preservedParams={{
            category,
            remote: params.remote,
            fullTime: params.fullTime,
            partTime: params.partTime,
            hourly: params.hourly,
            project: params.project,
            minSalary: params.minSalary,
            maxSalary: params.maxSalary,
          }}
        />
      </div>
      {(() => {
        const categories = ["All jobs", "Programming", "Product", "Sales", "Customer Support", "Technical", "Design", "Marketing", "Data", "Operations"];
        const categoryParams = new URLSearchParams();
        if (query) categoryParams.set("q", query);
        if (params.remote) categoryParams.set("remote", params.remote);
        if (params.fullTime) categoryParams.set("fullTime", params.fullTime);
        if (params.partTime) categoryParams.set("partTime", params.partTime);
        if (params.hourly) categoryParams.set("hourly", params.hourly);
        if (params.project) categoryParams.set("project", params.project);
        if (params.minSalary) categoryParams.set("minSalary", params.minSalary);
        if (params.maxSalary) categoryParams.set("maxSalary", params.maxSalary);

        return (
          <nav aria-label="Job categories" className="mt-6 flex gap-2 overflow-x-auto pb-2">
            {categories.map((item) => {
              const active = item === "All jobs" ? !category : category === item;
              const itemParams = new URLSearchParams(categoryParams);
              if (item !== "All jobs") itemParams.set("category", item);
              const href = itemParams.size ? `/jobs?${itemParams.toString()}` : "/jobs";
              return (
                <a
                  key={item}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${active ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-700"}`}
                >
                  {item}
                </a>
              );
            })}
          </nav>
        );
      })()}
      <div className="mt-6 grid gap-6 md:grid-cols-[220px_1fr]">
        <FilterPanel
          query={query}
          category={category}
          remote={Boolean(params.remote)}
          fullTime={Boolean(params.fullTime)}
          partTime={Boolean(params.partTime)}
          hourly={Boolean(params.hourly)}
          project={Boolean(params.project)}
          minSalary={params.minSalary}
          maxSalary={params.maxSalary}
        />
        <div className="grid content-start gap-4">
          {jobs.map((job) => (
            <JobCard key={job.id} {...job} />
          ))}
          {jobs.length === 0 && (
            <p className="rounded-lg border border-zinc-200 p-5 text-zinc-600">
              No jobs found. Check your search or try again later.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
