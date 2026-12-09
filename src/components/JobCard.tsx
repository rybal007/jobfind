import Link from "next/link";
import { SaveJobButton } from "@/components/SaveJobButton";

export function JobCard({
  id,
  title,
  company,
  location,
  tags,
  url,
}: {
  id: string;
  title: string;
  company: string;
  location: string;
  tags: string[];
  url?: string;
}) {
  return (
    <article className="group relative rounded-lg border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-balance text-lg font-bold leading-7 text-slate-950">{title}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">{company} · {location}</p>
        </div>
        <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">Remote</span>
      </div>
      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.slice(0, 5).map((tag) => (
            <span key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="mt-5 flex items-center justify-between gap-3">
        <Link
          href={`/jobs/${encodeURIComponent(id)}`}
          className="inline-flex items-center gap-1 text-sm font-bold text-indigo-700 transition group-hover:text-indigo-800"
        >
          View job <span aria-hidden="true">→</span>
        </Link>
        <SaveJobButton
          jobId={id}
          jobTitle={title}
          company={company}
          location={location}
          jobUrl={url}
          compact
        />
      </div>
    </article>
  );
}
