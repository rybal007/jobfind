import { getJob } from "@/actions/jobs";

export const instant = false;

export default async function JobDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await getJob(id);

  if (!job) {
    return (
      <main className="mx-auto w-full max-w-3xl px-6 py-10">
        <h1 className="text-3xl font-bold">Job not found</h1>
      </main>
    );
  }

  const description = job.description
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold">{job.title}</h1>
      <p className="mt-2 text-zinc-600">{job.company} · {job.location}</p>
      {job.salary && <p className="mt-2 text-sm font-medium">Salary: {job.salary}</p>}
      {description && <p className="mt-6 whitespace-pre-line text-zinc-700">{description.slice(0, 5000)}</p>}
      <a
        href={job.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-block rounded-md bg-blue-700 px-5 py-3 font-medium text-white"
      >
        Apply on company site
      </a>
    </main>
  );
}
