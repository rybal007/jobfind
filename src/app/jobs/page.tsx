import { getJobs } from "@/actions/jobs";
import { SearchBar } from "@/components/SearchBar";
import { FilterPanel } from "@/components/FilterPanel";
import { JobCard } from "@/components/JobCard";

export const instant = false;

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const query = Array.isArray(params.q) ? params.q[0] : params.q;
  const jobs = await getJobs({ query });

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase text-indigo-600">Explore opportunities</p>
        <h1 className="mt-2 text-balance text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">Find a remote job</h1>
      </div>
      <div className="mt-7">
        <SearchBar defaultValue={query} />
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-[220px_1fr]">
        <FilterPanel />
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
