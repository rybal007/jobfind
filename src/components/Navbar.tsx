import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="shrink-0 text-base font-bold tracking-tight text-slate-950">
          Job<span className="text-indigo-600">Finder</span>
        </Link>
        <div className="flex items-center gap-3 text-sm font-medium text-slate-600 sm:gap-5">
          <Link href="/jobs" className="transition-colors hover:text-indigo-700">Jobs</Link>
          <Link href="/dashboard" className="hidden transition-colors hover:text-indigo-700 sm:block">Dashboard</Link>
          <Link href="/saved-jobs" className="hidden transition-colors hover:text-indigo-700 sm:block">Saved</Link>
          <Link href="/applications" className="transition-colors hover:text-indigo-700">Applications</Link>
        </div>
      </nav>
    </header>
  );
}
