import { getJob } from "@/actions/jobs";
import { BackButton } from "@/components/BackButton";
import { SaveJobButton } from "@/components/SaveJobButton";
import { ApplyJobButton } from "@/components/ApplyJobButton";

export const instant = false;

function htmlToText(html: string): string {
  return html
    .replace(/<\/?(?:p|div|section|article|h[1-6])[^>]*>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<li[^>]*>/gi, "\n• ")
    .replace(/<\/li>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)))
    .replace(/[\t ]+\n/g, "\n")
    .replace(/\n[\t ]+/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export default async function JobDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let decodedId = id;
  try {
    decodedId = decodeURIComponent(id);
  } catch {
    decodedId = id;
  }
  const job = await getJob(decodedId);

  if (!job) {
    return (
      <main className="mx-auto w-full max-w-3xl px-6 py-10">
        <h1 className="text-3xl font-bold">Job not found</h1>
      </main>
    );
  }

  const description = htmlToText(job.description);
  const sections = description
    .split(/\n\n+/)
    .map((section) => section.trim())
    .filter(Boolean)
    .slice(0, 40);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <BackButton fallbackHref="/jobs" />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article>
          <header className="border-b border-slate-200 pb-7">
            <p className="text-sm font-bold text-indigo-600">{job.company}</p>
            <h1 className="mt-2 text-balance text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">{job.title}</h1>
            <p className="mt-3 text-base leading-7 text-slate-600">{job.location}</p>
            {job.salary && <p className="mt-2 text-sm font-bold text-slate-800">Rate: {job.salary}</p>}
          </header>
          {sections.length > 0 && (
            <div className="mt-8 max-w-prose text-[15px] leading-7 text-slate-700 sm:text-base sm:leading-8">
              {sections.map((section, index) => (
                <p key={index} className="mb-6 whitespace-pre-line last:mb-0">
                  {section}
                </p>
              ))}
            </div>
          )}
        </article>

        <aside className="lg:pt-1">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <p className="text-sm font-bold text-slate-950">Ready to apply?</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Continue to the company listing to submit your application.</p>
            <div className="mt-5">
              <ApplyJobButton
                jobId={job.id}
                jobTitle={job.title}
                company={job.company}
                location={job.location}
                jobUrl={job.url}
              />
            </div>
            <div className="mt-3">
              <SaveJobButton
                jobId={job.id}
                jobTitle={job.title}
                company={job.company}
                location={job.location}
                jobUrl={job.url}
              />
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
