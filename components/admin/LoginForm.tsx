"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="flex w-full max-w-sm flex-col gap-4 rounded-xl border border-line bg-card p-8">
      <h1 className="font-display text-2xl font-bold text-white">Admin sign in</h1>
      <label htmlFor="password" className="text-sm text-muted">
        Password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        required
        autoComplete="current-password"
        className="w-full rounded-lg border border-line bg-ink px-3 py-2.5 text-white focus:border-accent"
      />
      {state.errors?.form && (
        <p role="alert" className="text-sm text-[#ff9d7a]">
          {state.errors.form}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="min-h-11 rounded-lg bg-accent px-6 py-3 font-semibold text-ink hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
