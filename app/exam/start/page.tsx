"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { PAPERS, PaperKey } from "@/lib/types";
import Link from "next/link";
import { CheckIcon, ClockIcon } from "@/components/icons";
import Footer from "@/components/footer";

const Spinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="w-8 h-8 border-2 border-[#1a4731] border-t-transparent rounded-full animate-spin" />
  </div>
);

export default function StartPage() {
  const router = useRouter();
  const { user, hydrated } = useAuth();
  const [selected, setSelected] = useState<Set<PaperKey>>(new Set());
  const [error, setError] = useState("");

  if (!hydrated) return <Spinner />;
  if (!user) { router.replace("/auth"); return <Spinner />; }

  function toggle(p: PaperKey) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(p) ? next.delete(p) : next.add(p);
      return next;
    });
    setError("");
  }

  function handleStart() {
    if (selected.size === 0) { setError("Please select at least one paper."); return; }
    router.push(`/exam/session?papers=${Array.from(selected).sort().join(",")}`);
  }

  const totalQ = Array.from(selected).reduce((a, p) => a + PAPERS[p].totalQuestions, 0);
  const totalMins = Array.from(selected).reduce((a, p) => a + PAPERS[p].timeMinutes, 0);

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Mobile header */}
      <div className="bg-[#1a4731] px-4 py-3 flex items-center justify-between md:hidden">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center">
            <span className="text-[#1a4731] text-xs font-black">C</span>
          </div>
          <span className="text-white text-sm font-semibold">CCE Portal</span>
        </div>
        <Link href="/dashboard" className="text-white/70 text-xs font-medium">Dashboard</Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-6 sm:px-6 sm:py-12">
        <div className="bg-white border border-gray-100 shadow-sm rounded-2xl sm:rounded-3xl p-5 sm:p-10 w-full max-w-2xl">

          <div className="flex items-start justify-between mb-6 sm:mb-10">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900">Select Papers</h1>
              <p className="text-gray-400 text-sm sm:text-base mt-1">
                Hello {user.fullName.split(" ")[0]} — choose one or both papers
              </p>
            </div>
            <Link href="/dashboard" className="text-xs sm:text-sm text-gray-400 hover:text-gray-600 font-medium hidden sm:block">
              Back
            </Link>
          </div>

          <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
            {(Object.entries(PAPERS) as [PaperKey, typeof PAPERS[PaperKey]][]).map(([key, paper]) => {
              const isSelected = selected.has(key);
              return (
                <button
                  key={key}
                  onClick={() => toggle(key)}
                  className={`w-full border-2 rounded-2xl p-4 sm:p-6 text-left transition-all ${
                    isSelected ? "border-[#1a4731] bg-[#1a4731]/5" : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded flex items-center justify-center border-2 flex-shrink-0 mt-0.5 transition-colors ${
                      isSelected ? "bg-[#1a4731] border-[#1a4731] text-white" : "border-gray-300"
                    }`}>
                      {isSelected && <CheckIcon className="w-3 h-3" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="font-bold text-gray-900 text-sm sm:text-base">{paper.label}</span>
                        <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-medium">
                          {paper.totalQuestions} q · {paper.timeMinutes} min
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-400 mb-2">{paper.description}</p>
                      <div className="space-y-0.5">
                        {paper.parts.map((part) => (
                          <p key={part.label} className="text-xs text-gray-400">
                            — {part.label} ({part.subjects.reduce((a, s) => a + s.questions, 0)} q)
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {selected.size > 0 && (
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl px-4 py-3 mb-4 text-sm">
              <ClockIcon className="w-4 h-4 flex-shrink-0" />
              <span>
                <strong>{totalQ} questions</strong> · <strong>{totalMins} minutes</strong>
                {selected.size === 2 && " — combined"}
              </span>
            </div>
          )}

          {error && <p className="text-red-500 text-sm text-center mb-3 font-medium">{error}</p>}

          <button
            onClick={handleStart}
            disabled={selected.size === 0}
            className="w-full bg-[#1a4731] hover:bg-[#143826] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3.5 sm:py-4 rounded-2xl transition-colors text-sm sm:text-base"
          >
            Begin Exam
          </button>
        </div>
      </div>
      <Footer />
    </main>
  );
}
