"use server";

export async function toggleSavedJob(jobId: string) {
  return { ok: true, jobId };
}
