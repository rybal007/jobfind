"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const register = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "");

    try {
      const supabase = getSupabaseBrowserClient();
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name } },
      });

      if (signUpError) throw signUpError;

      if (data.session) {
        router.push("/dashboard");
        router.refresh();
      } else {
        setMessage("Account created. Check your email to confirm your address, then log in.");
      }
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to create account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto flex w-full max-w-md flex-col px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-950">Create account</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">Save jobs and track applications.</p>

      <form onSubmit={register} className="mt-8 grid gap-5">
        <label className="grid gap-2 text-sm font-bold text-slate-700">
          Name
          <input name="name" required autoComplete="name" className="h-12 rounded-lg border border-slate-300 px-4 font-normal outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-700">
          Email
          <input name="email" type="email" required autoComplete="email" className="h-12 rounded-lg border border-slate-300 px-4 font-normal outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-700">
          Password
          <input name="password" type="password" required minLength={6} autoComplete="new-password" className="h-12 rounded-lg border border-slate-300 px-4 font-normal outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" />
        </label>

        {error && <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {message && <p className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}

        <button disabled={loading} type="submit" className="h-12 rounded-lg bg-indigo-600 font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Already have an account? <Link href="/login" className="font-bold text-indigo-700">Log in</Link>
      </p>
    </main>
  );
}
