"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export function Navbar() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    try {
      const supabase = getSupabaseBrowserClient();
      supabase.auth.getSession().then(({ data }) => setLoggedIn(Boolean(data.session)));
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        setLoggedIn(Boolean(session));
      });
      return () => data.subscription.unsubscribe();
    } catch {
      return;
    }
  }, []);

  const logout = async () => {
    try {
      const supabase = getSupabaseBrowserClient();
      await supabase.auth.signOut();
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error(error);
    }
  };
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
          <Link href="/applications" className="hidden transition-colors hover:text-indigo-700 md:block">Applications</Link>
          {loggedIn ? (
            <button
              type="button"
              onClick={logout}
              className="rounded-lg border border-slate-300 px-3 py-2 font-bold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
            >
              Log out
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" className="hidden px-2 py-2 font-bold text-slate-700 transition hover:text-indigo-700 sm:block">Log in</Link>
              <Link href="/register" className="rounded-lg bg-indigo-600 px-3 py-2 font-bold text-white transition hover:bg-indigo-700">Register</Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
