"use client";

import { useEffect, useState } from "react";

export const SAVED_JOBS_KEY = "job-finder:saved-job-ids";

export function SaveJobButton({
  jobId,
  compact = false,
}: {
  jobId: string;
  compact?: boolean;
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const syncSavedState = () => {
      const savedIds = JSON.parse(localStorage.getItem(SAVED_JOBS_KEY) || "[]") as string[];
      setSaved(savedIds.includes(jobId));
    };

    syncSavedState();
    window.addEventListener("saved-jobs-updated", syncSavedState);
    return () => window.removeEventListener("saved-jobs-updated", syncSavedState);
  }, [jobId]);

  const toggleSaved = () => {
    const savedIds = JSON.parse(localStorage.getItem(SAVED_JOBS_KEY) || "[]") as string[];
    const nextIds = savedIds.includes(jobId)
      ? savedIds.filter((id) => id !== jobId)
      : [...savedIds, jobId];

    localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(nextIds));
    setSaved(nextIds.includes(jobId));
    window.dispatchEvent(new Event("saved-jobs-updated"));
  };

  return (
    <button
      type="button"
      onClick={toggleSaved}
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
