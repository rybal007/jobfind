import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start justify-center px-6 py-20">
      <p className="text-sm font-semibold text-blue-700">Job Hiring Finder</p>
      <h1 className="mt-3 max-w-2xl text-5xl font-bold leading-tight">
        Find work that fits your goals.
      </h1>
      <p className="mt-5 max-w-xl text-lg text-zinc-600">
        Search opportunities, save roles, and keep applications organized in one place.
      </p>
      <Link
        href="/jobs"
        className="mt-8 rounded-md bg-blue-700 px-5 py-3 font-medium text-white"
      >
        Browse jobs
      </Link>
    </main>
  );
}
