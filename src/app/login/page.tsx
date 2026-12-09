"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "");

    try {
      const supabase = getSupabaseBrowserClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) throw signInError;

      router.push("/dashboard");
      router.refresh();
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to log in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto flex w-full max-w-md flex-col px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-950">Log in</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">Welcome back. Continue your job search.</p>

      <form onSubmit={login} className="mt-8 grid gap-5">
        <label className="grid gap-2 text-sm font-bold text-slate-700">
          Email
          <input name="email" type="email" required autoComplete="email" className="h-12 rounded-lg border border-slate-300 px-4 font-normal outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-700">
          Password
          <input name="password" type="password" required autoComplete="current-password" className="h-12 rounded-lg border border-slate-300 px-4 font-normal outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" />
        </label>

        {error && <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        <button disabled={loading} type="submit" className="h-12 rounded-lg bg-indigo-600 font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Need an account? <Link href="/register" className="font-bold text-indigo-700">Create one</Link>
      </p>
    </main>
  );
}
