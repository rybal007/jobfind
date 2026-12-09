import { SearchBar } from "@/components/SearchBar";
import { FilterPanel } from "@/components/FilterPanel";
import { JobCard } from "@/components/JobCard";

export default function JobsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold">Find a job</h1>
      <div className="mt-6">
        <SearchBar />
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-[240px_1fr]">
        <FilterPanel />
        <div className="grid gap-4">
          <JobCard title="Frontend Engineer" company="Acme Labs" location="Remote" />
          <JobCard title="Product Designer" company="Northstar" location="New York, NY" />
        </div>
      </div>
    </main>
  );
}
