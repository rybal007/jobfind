"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export function ApplyJobButton({
  jobId,
  jobTitle,
  company,
  location,
  jobUrl,
}: {
  jobId: string;
  jobTitle: string;
  company: string;
  location: string;
  jobUrl: string;
}) {
  const [loggedIn, setLoggedIn] = useState(true);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    const loadApplication = async () => {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data: sessionData } = await supabase.auth.getSession();
        const user = sessionData.session?.user;
        setLoggedIn(Boolean(user));
        if (!user) return;

        const { data } = await supabase
          .from("applications")
          .select("id")
          .eq("user_id", user.id)
          .eq("job_id", jobId)
          .maybeSingle();
        setApplied(Boolean(data));
      } catch {
        setLoggedIn(false);
      }
    };

    loadApplication();
  }, [jobId]);

  const trackApplication = async () => {
    try {
      const supabase = getSupabaseBrowserClient();
      const { data: sessionData } = await supabase.auth.getSession();
      const user = sessionData.session?.user;
      if (!user) {
        setLoggedIn(false);
        return;
      }

      const { error } = await supabase.from("applications").upsert({
        user_id: user.id,
        job_id: jobId,
        job_title: jobTitle,
        company,
        location,
        job_url: jobUrl,
        status: "applied",
        updated_at: new Date().toISOString(),
      }, { onConflict: "user_id,job_id" });

      if (!error) setApplied(true);
    } catch {
      setLoggedIn(false);
    }
  };

  if (!loggedIn) {
    return (
      <Link
        href="/login"
        className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 font-bold text-white"
      >
        Log in to apply
      </Link>
    );
  }

  return (
    <a
      href={jobUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackApplication}
      className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 font-bold text-white shadow-sm transition hover:bg-indigo-700"
    >
      {applied ? "Applied - Open company site" : "Apply on company site"}
    </a>
  );
}
