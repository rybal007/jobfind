"use server";

import type { Job } from "@/types/job";

const REMOTE_OK_API = "https://remoteok.com/api";

type RemoteOkJob = {
  id?: string;
  position?: string;
  company?: string;
  location?: string;
  description?: string;
  url?: string;
  tags?: string[];
  date?: string;
  salary_min?: number;
  salary_max?: number;
};

async function fetchRemoteJobs(): Promise<RemoteOkJob[]> {
  const response = await fetch(REMOTE_OK_API, {
    headers: {
      Accept: "application/json",
      "User-Agent": "Job-Hiring-Finder",
    },
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error(`Remote OK returned ${response.status}`);
  }

  const data = (await response.json()) as RemoteOkJob[];
  return data.filter((job) => typeof job.id === "string");
}

function normalizeJob(job: RemoteOkJob): Job {
  const salary =
    job.salary_min || job.salary_max
      ? [job.salary_min, job.salary_max]
          .filter((value): value is number => typeof value === "number")
          .join(" - ")
      : undefined;

  return {
    id: String(job.id),
    title: job.position || "Untitled role",
    company: job.company || "Unknown company",
    location: job.location || "Remote",
    description: job.description || "",
    url: job.url || `https://remoteok.com/remote-jobs/${job.id}`,
    tags: Array.isArray(job.tags) ? job.tags.slice(0, 6) : [],
    date: job.date,
    salary: salary ? `$${salary}` : undefined,
  };
}

export async function getJobs(filters?: { query?: string }): Promise<Job[]> {
  try {
    const jobs = (await fetchRemoteJobs()).map(normalizeJob);
    const query = filters?.query?.trim().toLowerCase();

    if (!query) return jobs.slice(0, 30);

    return jobs
      .filter((job) =>
        [job.title, job.company, job.location, job.description, ...job.tags]
          .join(" ")
          .toLowerCase()
          .includes(query),
      )
      .slice(0, 30);
  } catch {
    return [];
  }
}

export async function getJob(id: string): Promise<Job | null> {
  try {
    const jobs = await fetchRemoteJobs();
    const match = jobs.find((job) => String(job.id) === id);
    return match ? normalizeJob(match) : null;
  } catch {
    return null;
  }
}
