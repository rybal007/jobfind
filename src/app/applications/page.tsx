"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase";

type ApplicationRow = {
  id: string;
  job_id: string;
  job_title: string | null;
  company: string | null;
  location: string | null;
  job_url: string | null;
  status: string;
  created_at: string;
};

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<ApplicationRow[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loggedIn, setLoggedIn] = useState(true);

  useEffect(() => {
    const loadApplications = async () => {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data: sessionData } = await supabase.auth.getSession();
        const user = sessionData.session?.user;
        if (!user) {
          setLoggedIn(false);
          setLoaded(true);
          return;
        }

        const { data, error } = await supabase
          .from("applications")
          .select("id, job_id, job_title, company, location, job_url, status, created_at")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });
        if (error) throw error;
        setApplications((data || []) as ApplicationRow[]);
      } catch {
        setApplications([]);
      } finally {
        setLoaded(true);
      }
    };

    loadApplications();
  }, []);
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-bold">Applications</h1>
      {!loaded ? (
        <p className="mt-6 text-slate-600">Loading applications...</p>
      ) : !loggedIn ? (
        <p className="mt-6 rounded-lg border border-slate-200 p-5 text-slate-600">
          <Link href="/login" className="font-bold text-indigo-700">Log in</Link> to view applications for your account.
        </p>
      ) : applications.length > 0 ? (
        <div className="mt-6 grid gap-4">
          {applications.map((application) => (
            <article key={application.id} className="rounded-lg border border-slate-200 bg-white p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-bold text-slate-950">{application.job_title || "Job application"}</h2>
                  <p className="mt-1 text-sm text-slate-600">{application.company || "Unknown company"} · {application.location || "Remote"}</p>
                </div>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold capitalize text-indigo-700">{application.status}</span>
              </div>
              {application.job_url && (
                <a href={application.job_url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-bold text-indigo-700">
                  Open company listing
                </a>
              )}
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-lg border border-slate-200 p-5 text-slate-600">You have not applied to any jobs yet.</p>
      )}
    </main>
  );
}
