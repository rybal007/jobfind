import Link from "next/link";

export function JobCard({
  id,
  title,
  company,
  location,
  tags,
}: {
  id: string;
  title: string;
  company: string;
  location: string;
  tags: string[];
}) {
  return (
    <article className="rounded-lg border border-zinc-200 p-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-zinc-600">{company} · {location}</p>
      {tags.length > 0 && (
        <p className="mt-3 text-xs text-zinc-500">{tags.join(" · ")}</p>
      )}
      <Link
        href={`/jobs/${encodeURIComponent(id)}`}
        className="mt-4 inline-block text-sm font-medium text-blue-700"
      >
        View job
      </Link>
    </article>
  );
}
