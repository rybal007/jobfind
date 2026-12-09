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
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold">Find a remote job</h1>
      <div className="mt-6">
        <SearchBar defaultValue={query} />
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-[240px_1fr]">
        <FilterPanel />
        <div className="grid gap-4">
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
