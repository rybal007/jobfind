"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export function SaveJobButton({
  jobId,
  compact = false,
  jobTitle,
  company,
  location,
  jobUrl,
}: {
  jobId: string;
  compact?: boolean;
  jobTitle?: string;
  company?: string;
  location?: string;
  jobUrl?: string;
}) {
  const [saved, setSaved] = useState(false);
  const [loggedIn, setLoggedIn] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const syncSavedState = async () => {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data: sessionData } = await supabase.auth.getSession();
        const user = sessionData.session?.user;
        setLoggedIn(Boolean(user));
        if (!user) {
          setSaved(false);
          return;
        }

        const { data } = await supabase
          .from("saved_jobs")
          .select("job_id")
          .eq("user_id", user.id)
          .eq("job_id", jobId)
          .maybeSingle();
        setSaved(Boolean(data));
      } catch {
        setLoggedIn(false);
      }
    };

    syncSavedState();
  }, [jobId]);

  const toggleSaved = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const { data: sessionData } = await supabase.auth.getSession();
      const user = sessionData.session?.user;
      if (!user) {
        setLoggedIn(false);
        return;
      }

      if (saved) {
        await supabase
          .from("saved_jobs")
          .delete()
          .eq("user_id", user.id)
          .eq("job_id", jobId);
        setSaved(false);
      } else {
        await supabase.from("saved_jobs").insert({
          user_id: user.id,
          job_id: jobId,
          job_title: jobTitle,
          company,
          location,
          job_url: jobUrl,
        });
        setSaved(true);
      }
      window.dispatchEvent(new Event("saved-jobs-updated"));
    } finally {
      setBusy(false);
    }
  };

  if (!loggedIn) {
    return (
      <Link
        href="/login"
        className={compact
          ? "inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700"
          : "inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 font-bold text-slate-800"}
      >
        Log in to save
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleSaved}
      disabled={busy}
      aria-pressed={saved}
      className={
        compact
          ? `inline-flex h-9 items-center justify-center rounded-lg border px-3 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${saved ? "border-indigo-200 bg-indigo-50 text-indigo-700" : "border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:text-indigo-700"}`
          : `inline-flex w-full items-center justify-center rounded-lg border px-5 py-3 font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${saved ? "border-indigo-200 bg-indigo-50 text-indigo-700" : "border-slate-300 bg-white text-slate-800 hover:border-indigo-300 hover:text-indigo-700"}`
      }
    >
      {saved ? "Saved" : "Save this job"}
    </button>
  );
}
