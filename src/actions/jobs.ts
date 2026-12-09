"use server";

import type { Job } from "@/types/job";

const PROVIDERS = {
  remoteOk: "https://remoteok.com/api",
  jobicy: "https://jobicy.com/api/v2/remote-jobs?count=50",
  arbeitnow: "https://www.arbeitnow.com/api/job-board-api",
  himalayas: "https://himalayas.app/jobs/api?limit=50",
};

function makeJobId(source: string, seed: unknown): string {
  const text = String(seed || "");
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  const suffix = (hash >>> 0).toString(36);
  return `${source}-${suffix}`;
}

async function fetchJson(url: string) {
  const response = await fetch(url, {
    headers: { Accept: "application/json", "User-Agent": "Job-Hiring-Finder" },
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return response.json();
}

function workTypes(text: string, explicit?: string[]) {
  const types = explicit ? [...explicit] : [];
  const searchable = text.toLowerCase();
  types.push("Remote");
  if (/\b(part[- ]?time|part time)\b/.test(searchable)) types.push("Part-time");
  if (/\b(hourly|per hour|\/hour|\/hr)\b/.test(searchable)) types.push("Hourly");
  if (/\b(per project|project[- ]?based|freelance|contract)\b/.test(searchable)) types.push("Per project");
  if (/\b(full[- ]?time|full time)\b/.test(searchable) || types.length === 1) types.push("Full-time");
  return [...new Set(types)];
}

function salaryDetails(min?: number, max?: number, period?: string) {
  const minValue = typeof min === "number" ? min : undefined;
  const maxValue = typeof max === "number" ? max : undefined;
  if (minValue === undefined && maxValue === undefined) return {};

  const isHourly = period === "hourly";
  const toHourly = (value: number) => isHourly ? value : Math.round(value / 2080);
  const hourlyMin = minValue === undefined ? undefined : toHourly(minValue);
  const hourlyMax = maxValue === undefined ? undefined : toHourly(maxValue);
  const values = [hourlyMin, hourlyMax].filter((value): value is number => value !== undefined);

  return {
    salary: values.length ? `$${values.join(" - ")} / hr` : undefined,
    salaryMin: hourlyMin,
    salaryMax: hourlyMax,
  };
}

async function fetchRemoteOk(): Promise<Job[]> {
  const data = await fetchJson(PROVIDERS.remoteOk) as Array<Record<string, unknown>>;
  return data
    .filter((job) => job.id !== undefined && job.id !== null)
    .map((job) => {
      const tags = Array.isArray(job.tags) ? job.tags.map(String).slice(0, 6) : [];
      const text = [job.position, job.location, job.description, ...tags].join(" ");
      const min = typeof job.salary_min === "number" ? job.salary_min : undefined;
      const max = typeof job.salary_max === "number" ? job.salary_max : undefined;
      return {
        id: makeJobId("remote-ok", job.id),
        title: String(job.position || "Untitled role"),
        company: String(job.company || "Unknown company"),
        location: String(job.location || "Remote"),
        description: String(job.description || ""),
        url: String(job.url || `https://remoteok.com/remote-jobs/${job.id}`),
        tags,
        date: typeof job.date === "string" ? job.date : undefined,
        ...salaryDetails(min, max, "annual"),
        workType: workTypes(text),
        source: "Remote OK",
      };
    });
}

async function fetchJobicy(): Promise<Job[]> {
  const data = await fetchJson(PROVIDERS.jobicy) as { jobs?: Array<Record<string, unknown>> };
  return (data.jobs || []).map((job) => {
    const types = Array.isArray(job.jobType) ? job.jobType.map(String) : [];
    const tags = Array.isArray(job.jobIndustry) ? job.jobIndustry.map(String).slice(0, 6) : [];
    const text = [job.jobTitle, job.jobGeo, job.jobDescription, job.jobExcerpt, ...types, ...tags].join(" ");
    const min = typeof job.salaryMin === "number" ? job.salaryMin : undefined;
    const max = typeof job.salaryMax === "number" ? job.salaryMax : undefined;
    return {
      id: makeJobId("jobicy", job.id),
      title: String(job.jobTitle || "Untitled role"),
      company: String(job.companyName || "Unknown company"),
      location: String(job.jobGeo || "Remote"),
      description: String(job.jobDescription || job.jobExcerpt || ""),
      url: String(job.url || "https://jobicy.com/remote-jobs"),
      tags,
      date: typeof job.pubDate === "string" ? job.pubDate : undefined,
      ...salaryDetails(min, max, typeof job.salaryPeriod === "string" ? job.salaryPeriod : "annual"),
      workType: workTypes(text, types),
      source: "Jobicy",
    };
  });
}

async function fetchArbeitnow(): Promise<Job[]> {
  const data = await fetchJson(PROVIDERS.arbeitnow) as { data?: Array<Record<string, unknown>> };
  return (data.data || [])
    .filter((job) => job.remote === true)
    .map((job) => {
      const tags = Array.isArray(job.tags) ? job.tags.map(String).slice(0, 6) : [];
      const types = Array.isArray(job.job_types) ? job.job_types.map(String) : [];
      const text = [job.title, job.location, job.description, job.company_name, ...tags, ...types].join(" ");
      return {
        id: makeJobId("arbeitnow", job.slug || job.url || job.title),
        title: String(job.title || "Untitled role"),
        company: String(job.company_name || "Unknown company"),
        location: String(job.location || "Remote"),
        description: String(job.description || ""),
        url: String(job.url || "https://www.arbeitnow.com"),
        tags,
        date: typeof job.created_at === "number" ? new Date(job.created_at * 1000).toISOString() : undefined,
        workType: workTypes(text, types),
        source: "Arbeitnow",
      };
    });
}

async function fetchHimalayas(): Promise<Job[]> {
  const data = await fetchJson(PROVIDERS.himalayas) as { jobs?: Array<Record<string, unknown>> };
  return (data.jobs || []).map((job) => {
    const restrictions = Array.isArray(job.locationRestrictions) ? job.locationRestrictions.map(String) : [];
    const categories = Array.isArray(job.categories) ? job.categories.map(String).slice(0, 6) : [];
    const text = [job.title, job.excerpt, job.description, ...restrictions, ...categories].join(" ");
    const min = typeof job.minSalary === "number" ? job.minSalary : undefined;
    const max = typeof job.maxSalary === "number" ? job.maxSalary : undefined;
    return {
      id: makeJobId("himalayas", job.guid || job.applicationLink || job.title),
      title: String(job.title || "Untitled role"),
      company: String(job.companyName || "Unknown company"),
      location: restrictions.length ? restrictions.join(", ") : "Remote",
      description: String(job.description || job.excerpt || ""),
      url: String(job.applicationLink || "https://himalayas.app/jobs"),
      tags: categories,
      date: typeof job.pubDate === "number" ? new Date(job.pubDate * 1000).toISOString() : undefined,
      ...salaryDetails(min, max, typeof job.salaryPeriod === "string" ? job.salaryPeriod : "annual"),
      workType: workTypes(text, typeof job.employmentType === "string" ? [job.employmentType] : undefined),
      source: "Himalayas",
    };
  });
}

async function fetchRemoteJobs(): Promise<Job[]> {
  const results = await Promise.allSettled([
    fetchRemoteOk(),
    fetchJobicy(),
    fetchArbeitnow(),
    fetchHimalayas(),
  ]);

  const jobs = results.flatMap((result) => result.status === "fulfilled" ? result.value : []);
  const seen = new Set<string>();

  return jobs.filter((job) => {
    const key = `${job.title.toLowerCase()}|${job.company.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 60);
}

export async function getJobs(filters?: {
  query?: string;
  category?: string;
  workTypes?: string[];
  minSalary?: number;
  maxSalary?: number;
}): Promise<Job[]> {
  const jobs = await fetchRemoteJobs();
  const query = filters?.query?.trim().toLowerCase();
  const categoryKeywords: Record<string, string[]> = {
    Programming: ["software", "developer", "engineer", "programming", "coding", "javascript", "typescript", "python", "java", "react", "node", "backend", "frontend", "full stack", "data engineer"],
    Product: ["product manager", "product owner", "product designer", "product operations", "product"],
    Sales: ["sales", "account executive", "account manager", "business development", "revenue", "partnership"],
    "Customer Support": ["customer support", "customer success", "customer service", "support specialist", "help desk", "client success", "technical support"],
    Technical: ["technical", "devops", "cloud", "infrastructure", "network", "systems", "security", "qa", "quality assurance", "site reliability", "sre", "platform"],
    Design: ["design", "ux", "ui", "product designer", "graphic", "creative", "figma"],
    Marketing: ["marketing", "growth", "seo", "content", "brand", "communications", "campaign"],
    Data: ["data", "analytics", "analyst", "machine learning", "artificial intelligence", "bi", "business intelligence", "data scientist"],
    Operations: ["operations", "project manager", "program manager", "coordinator", "business operations", "logistics", "supply chain"],
  };

  return jobs
    .filter((job) => {
      if (!query) return true;
      return [job.title, job.company, job.location, job.description, ...job.tags]
        .join(" ").toLowerCase().includes(query);
    })
    .filter((job) => {
      const category = filters?.category;
      if (!category) return true;
      const keywords = categoryKeywords[category] || [];
      const searchable = [job.title, job.company, job.description, ...job.tags].join(" ").toLowerCase();
      return keywords.some((keyword) => searchable.includes(keyword));
    })
    .filter((job) => {
      const workTypes = filters?.workTypes || [];
      if (workTypes.length === 0) return true;
      return workTypes.some((workType) => job.workType.includes(workType));
    })
    .filter((job) => {
      if (filters?.minSalary && (!job.salaryMax || job.salaryMax < filters.minSalary)) return false;
      if (filters?.maxSalary && (!job.salaryMin || job.salaryMin > filters.maxSalary)) return false;
      return true;
    })
    .slice(0, 30);
}

export async function getJob(id: string): Promise<Job | null> {
  const jobs = await fetchRemoteJobs();
  return jobs.find((job) => job.id === id) || null;
}
