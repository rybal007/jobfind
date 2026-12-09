"use client";

import { useEffect, useState } from "react";
import { getJob } from "@/actions/jobs";
import { JobCard } from "@/components/JobCard";
import { SAVED_JOBS_KEY } from "@/components/SaveJobButton";
import type { Job } from "@/types/job";

export default function SavedJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadSavedJobs = async () => {
      const ids = JSON.parse(localStorage.getItem(SAVED_JOBS_KEY) || "[]") as string[];
      const results = await Promise.all(ids.map((id) => getJob(id)));
      setJobs(results.filter((job): job is Job => job !== null));
      setLoaded(true);
    };

    loadSavedJobs();
    window.addEventListener("saved-jobs-updated", loadSavedJobs);
    return () => window.removeEventListener("saved-jobs-updated", loadSavedJobs);
  }, []);

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-bold">Saved jobs</h1>
      {!loaded ? (
        <p className="mt-6 text-slate-600">Loading saved jobs...</p>
      ) : jobs.length > 0 ? (
        <div className="mt-6 grid gap-4">
          {jobs.map((job) => (
            <JobCard key={job.id} {...job} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-lg border border-slate-200 p-5 text-slate-600">
          You have not saved any jobs yet.
        </p>
      )}
    </main>
  );
}
