import Link from "next/link";

export function JobCard({
  title,
  company,
  location,
}: {
  title: string;
  company: string;
  location: string;
}) {
  return (
    <article className="rounded-lg border border-zinc-200 p-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-zinc-600">{company} · {location}</p>
      <Link href="/jobs/1" className="mt-4 inline-block text-sm font-medium text-blue-700">
        View job
      </Link>
    </article>
  );
}
