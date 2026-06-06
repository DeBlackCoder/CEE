"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { UserIcon, LockIcon, SpinnerIcon } from "@/components/icons";

type Mode = "signin" | "signup";

export default function AuthPage() {
  const router = useRouter();
  const { user, hydrated, setUser } = useAuth();

  // Already signed in — skip to dashboard
  useEffect(() => {
    if (hydrated && user) router.replace("/dashboard");
  }, [hydrated, user, router]);

  const [mode, setMode] = useState<Mode>("signin");
  const [form, setForm] = useState({ fullName: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!hydrated) return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f3ee]">
      <div className="w-8 h-8 border-2 border-[#1a4731] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  function update(field: string, val: string) {
    setForm((p) => ({ ...p, [field]: val }));
    setError("");
  }

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    setError("");

    if (mode === "signup") {
      if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
      if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    }

    setLoading(true);
    try {
      if (mode === "signup") {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fullName: form.fullName, password: form.password }),
        });
        const data = await res.json();
        if (!res.ok) { setError(data.error); return; }
      }

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: form.fullName, password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error); return; }

      setUser(data.user);
      router.push("/dashboard");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function switchMode(m: Mode) {
    setMode(m);
    setError("");
    setForm({ fullName: "", password: "", confirm: "" });
  }

  const inputClass =
    "w-full bg-white border border-gray-200 rounded-2xl pl-12 pr-5 py-4 text-base text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a4731]/25 focus:border-[#1a4731] transition-colors";

  return (
    <div className="min-h-screen flex">

      {/* ── Left panel ─────────────────────────────────── */}
      <div className="hidden md:flex w-1/2 relative overflow-hidden flex-col justify-between p-16"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1400&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#1a4731]/80" />

        {/* Circles */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute top-24 -right-20 w-72 h-72 rounded-full bg-white/5" />
        <div className="absolute bottom-40 -left-16 w-56 h-56 rounded-full bg-white/5" />
        <div className="absolute -bottom-24 right-10 w-80 h-80 rounded-full bg-white/5" />

        {/* Logo */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-3 bg-white/10 rounded-2xl px-4 py-3">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
              <span className="text-[#1a4731] text-sm font-black tracking-tight">C</span>
            </div>
            <span className="text-white text-base font-semibold tracking-widest uppercase">CCE Portal</span>
          </div>
        </div>

        {/* Tagline */}
        <div className="relative z-10">
          <h2 className="text-white text-5xl font-bold leading-tight mb-6">
            Your prep,<br />
            <span className="italic font-light">organised</span><br />
            <span className="font-extrabold">beautifully.</span>
          </h2>
          <p className="text-white/60 text-base leading-relaxed max-w-sm">
            Practice every NCEE subject, track your progress,
            and review past results — all in one place.
          </p>
        </div>

        {/* Bottom credits */}
        <div className="relative z-10 space-y-2">
          <p className="text-white/70 text-base font-semibold tracking-wide">
            Powered by <span className="text-white font-bold">Avulex Technologies</span>
          </p>
          <p className="text-white/50 text-base tracking-wide">
            Built for <span className="text-white/80 font-semibold">God&apos;s love Ojie Wahua</span>
          </p>
        </div>

        
      </div>

      {/* ── Right panel ──────────────────────────────────── */}
      <div className="flex-1 bg-[#f5f3ee] flex items-center justify-center px-10 py-16">
        <div className="w-full max-w-md">

          {/* Heading */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              {mode === "signin" ? "Welcome back" : "Create account"}
            </h1>
            <p className="text-gray-500 text-base mt-2">
              {mode === "signin"
                ? "Sign in to continue to your account"
                : "Join to start practising for the NCEE"}
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-2xl px-5 py-4 mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                {mode === "signup" ? "Full Name" : "Name"}
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                  <UserIcon className="w-5 h-5" />
                </span>
                <input
                  type="text" required autoFocus
                  value={form.fullName}
                  onChange={(e) => update("fullName", e.target.value)}
                  placeholder={mode === "signup" ? "e.g. Adaeze Okonkwo" : "Your name"}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                  <LockIcon className="w-5 h-5" />
                </span>
                <input
                  type="password" required
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  placeholder={mode === "signup" ? "At least 6 characters" : "Your password"}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Confirm — signup only */}
            {mode === "signup" && (
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    <LockIcon className="w-5 h-5" />
                  </span>
                  <input
                    type="password" required
                    value={form.confirm}
                    onChange={(e) => update("confirm", e.target.value)}
                    placeholder="Repeat password"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            <button
              type="submit" disabled={loading}
              className="w-full bg-[#1a4731] hover:bg-[#143826] disabled:opacity-60 text-white font-semibold text-base py-4 rounded-2xl transition-colors flex items-center justify-center gap-2 tracking-wide mt-2"
            >
              {loading
                ? <><SpinnerIcon className="w-5 h-5" /> Processing…</>
                : mode === "signin" ? "Sign in" : "Create account"
              }
            </button>
          </form>

          <div className="mt-8 text-center">
            {mode === "signin" ? (
              <p className="text-base text-gray-500">
                New here?{" "}
                <button onClick={() => switchMode("signup")} className="text-[#1a4731] font-semibold hover:underline">
                  Create a free account
                </button>
              </p>
            ) : (
              <p className="text-base text-gray-500">
                Already have an account?{" "}
                <button onClick={() => switchMode("signin")} className="text-[#1a4731] font-semibold hover:underline">
                  Sign in
                </button>
              </p>
            )}
          </div>

          <div className="text-center text-xs text-gray-400 mt-10 space-y-1">
            <p className="tracking-wide">NCEE Mock Exam Practice Platform</p>
            <p>Powered by <span className="font-medium text-gray-500">Avulex Technologies</span></p>
            <p>Built for God&apos;s love — <span className="font-medium text-gray-500">Ojie Wahua</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
