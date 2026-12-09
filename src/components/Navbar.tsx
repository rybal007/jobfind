import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-bold">Job Finder</Link>
        <div className="flex gap-5 text-sm">
          <Link href="/jobs">Jobs</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/saved-jobs">Saved</Link>
          <Link href="/applications">Applications</Link>
        </div>
      </nav>
    </header>
  );
}
