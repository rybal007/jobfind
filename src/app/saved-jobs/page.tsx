"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getJob } from "@/actions/jobs";
import { JobCard } from "@/components/JobCard";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import type { Job } from "@/types/job";

export default function SavedJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loggedIn, setLoggedIn] = useState(true);

  useEffect(() => {
    const loadSavedJobs = async () => {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data: sessionData } = await supabase.auth.getSession();
        const user = sessionData.session?.user;
        if (!user) {
          setLoggedIn(false);
          setLoaded(true);
          return;
        }

        setLoggedIn(true);
        const { data, error } = await supabase
          .from("saved_jobs")
          .select("job_id, job_title, company, location, job_url")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });
        if (error) throw error;

        const rows = data || [];
        const results = await Promise.all(rows.map(async (row) => {
          const liveJob = await getJob(row.job_id);
          return liveJob || {
            id: row.job_id,
            title: row.job_title || "Saved job",
            company: row.company || "Unknown company",
            location: row.location || "Remote",
            description: "",
            url: row.job_url || "",
            tags: [],
            workType: ["Remote"],
          } satisfies Job;
        }));
        setJobs(results);
      } catch {
        setJobs([]);
      } finally {
        setLoaded(true);
      }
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
      ) : !loggedIn ? (
        <p className="mt-6 rounded-lg border border-slate-200 p-5 text-slate-600">
          <Link href="/login" className="font-bold text-indigo-700">Log in</Link> to view jobs saved to your account.
        </p>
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
