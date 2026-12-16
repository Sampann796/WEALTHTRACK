"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Eye,
  EyeOff,
  Fingerprint,
  LoaderCircle,
  LockKeyhole,
  WalletCards,
} from "lucide-react";
import Field from "../ui/Field";

/**
 * LoginPanel — Unauthenticated entry screen supporting both sign-in and account registration.
 * Validates inputs client-side before delegating submission to `onAuth(mode, form)`.
 */
export default function LoginPanel({ onAuth, busy, error, setError }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function submit(e) {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return setError("Enter a valid email address.");
    }
    if (form.password.length < 8) {
      return setError("Password must be at least 8 characters.");
    }
    if (mode === "register" && !/^[a-z\d]{3,30}$/i.test(form.name.trim())) {
      return setError(
        "Name must be 3–30 letters or numbers (the current API does not accept spaces)."
      );
    }
    if (mode === "register" && !/^\d{10}$/.test(form.mobile)) {
      return setError("Enter a 10-digit mobile number.");
    }
    onAuth(mode, form);
  }

  return (
    <div className="relative mx-auto grid min-h-screen max-w-[1200px] items-center gap-12 px-5 py-12 lg:grid-cols-[1fr_440px] lg:gap-16 lg:px-12">

      {/* Left Hero Section */}
      <div className="max-w-[540px]">
        <h1 className="display text-[44px] font-medium leading-[1.12] tracking-[-.045em] text-slateblue sm:text-[52px] lg:text-[60px]">
          Take control of your
          <span className="text-teal"> financial </span>
          future.
        </h1>

        <p className="mt-6 max-w-[430px] text-[14px] leading-7 text-slateblue/60">
          A clearer view of everything you own. Bring your investments
          together, track your financial progress, and make every
          decision with confidence.
        </p>

        {/* Trust Features */}
        <div className="mt-10 grid max-w-[440px] grid-cols-2 gap-3">
          <div className="rounded-xl border border-slateblue/8 bg-white/70 p-4">
            <div className="mb-3 grid h-9 w-9 place-items-center rounded-lg bg-teal/10 text-teal">
              <Fingerprint size={18} />
            </div>
            <p className="text-[12px] font-semibold text-slateblue">
              Privacy first
            </p>
            <p className="mt-1 text-[10px] leading-5 text-slateblue/50">
              Your information stays protected.
            </p>
          </div>

          <div className="rounded-xl border border-slateblue/8 bg-white/70 p-4">
            <div className="mb-3 grid h-9 w-9 place-items-center rounded-lg bg-rose/15 text-burgundy">
              <BadgeCheck size={18} />
            </div>
            <p className="text-[12px] font-semibold text-slateblue">
              Your portfolio
            </p>
            <p className="mt-1 text-[10px] leading-5 text-slateblue/50">
              Everything in one place.
            </p>
          </div>
        </div>
      </div>

      {/* Authentication Card */}
      <div className="w-full rounded-3xl border border-slateblue/10 bg-white p-7 shadow-soft sm:p-9">

        {/* Card Header */}
        <div className="mb-8">
          <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-deepteal text-white shadow-sm">
            <WalletCards size={22} />
          </div>

          <h2 className="display text-[25px] font-semibold tracking-[-.025em] text-slateblue">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h2>

          <p className="mt-2 text-[12px] leading-5 text-slateblue/50">
            {mode === "login"
              ? "Sign in to continue to your financial workspace."
              : "Enter your details to get started with WealthTrack."}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={submit} className="space-y-5">

          {mode === "register" && (
            <>
              <Field
                label="Name"
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Enter your name"
                autoComplete="name"
              />

              <Field
                label="Mobile number"
                name="mobile"
                value={form.mobile}
                onChange={update}
                placeholder="10-digit mobile number"
                inputMode="numeric"
              />
            </>
          )}

          <Field
            label="Email address"
            name="email"
            type="email"
            value={form.email}
            onChange={update}
            placeholder="you@example.com"
            autoComplete="email"
          />

          {/* Password */}
          <div>
            <label className="mb-2 block text-[10px] font-bold uppercase tracking-[.12em] text-slateblue/60">
              Password
            </label>

            <div className="relative">
              <input
                required
                minLength={8}
                name="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={update}
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
                placeholder="Enter your password"
                className="h-12 w-full rounded-xl border border-slateblue/10 bg-paper/50 px-4 pr-12 text-[13px] text-slateblue outline-none transition-all placeholder:text-slateblue/30 hover:border-slateblue/20 focus:border-teal/60 focus:bg-white focus:ring-4 focus:ring-teal/5"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slateblue/40 transition hover:text-teal"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose/20 bg-rose/5 px-4 py-3 text-[12px] leading-5 text-burgundy"
            >
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            disabled={busy}
            className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-deepteal text-[13px] font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slateblue hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <>
                {mode === "login" ? "Sign in to your account" : "Create account"}
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </>
            )}
          </button>
        </form>

        {/* Switch Mode */}
        <div className="mt-7 text-center text-[12px] text-slateblue/50">
          {mode === "login"
            ? "New to WealthTrack?"
            : "Already have an account?"}

          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
            className="ml-1.5 font-bold text-teal transition hover:text-deepteal"
          >
            {mode === "login" ? "Create an account" : "Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
}