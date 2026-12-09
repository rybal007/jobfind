"use server";

export async function createApplication(jobId: string) {
  return { ok: true, jobId };
}
