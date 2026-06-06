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

  // Show spinner until localStorage has been read — prevents hydration mismatch
  if (!hydrated) return <Spinner />;

  if (!user) {
    router.replace("/auth");
    return <Spinner />;
  }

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
    const papersParam = Array.from(selected).sort().join(",");
    router.push(`/exam/session?papers=${papersParam}`);
  }

  const totalQ = Array.from(selected).reduce((a, p) => a + PAPERS[p].totalQuestions, 0);
  const totalMins = Array.from(selected).reduce((a, p) => a + PAPERS[p].timeMinutes, 0);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 py-12">
      <div className="bg-white border border-gray-100 shadow-sm rounded-3xl p-10 max-w-2xl w-full">

        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Select Papers</h1>
            <p className="text-gray-400 text-base mt-1">
              Hello {user.fullName.split(" ")[0]} — choose one or both papers
            </p>
          </div>
          <Link href="/dashboard" className="text-sm text-gray-400 hover:text-gray-600 font-medium">
            Back
          </Link>
        </div>

        <div className="space-y-4 mb-8">
          {(Object.entries(PAPERS) as [PaperKey, typeof PAPERS[PaperKey]][]).map(([key, paper]) => {
            const isSelected = selected.has(key);
            return (
              <button
                key={key}
                onClick={() => toggle(key)}
                className={`w-full border-2 rounded-2xl p-6 text-left transition-all ${
                  isSelected ? "border-[#1a4731] bg-[#1a4731]/5" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-6 h-6 rounded flex items-center justify-center border-2 flex-shrink-0 mt-0.5 transition-colors ${
                    isSelected ? "bg-[#1a4731] border-[#1a4731] text-white" : "border-gray-300"
                  }`}>
                    {isSelected && <CheckIcon className="w-3.5 h-3.5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap mb-2">
                      <span className="font-bold text-gray-900 text-base">{paper.label}</span>
                      <span className="text-sm bg-gray-100 text-gray-500 px-3 py-1 rounded-full font-medium">
                        {paper.totalQuestions} questions · {paper.timeMinutes} mins
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mb-3">{paper.description}</p>
                    <div className="space-y-1">
                      {paper.parts.map((part) => (
                        <p key={part.label} className="text-sm text-gray-400">
                          — {part.label} ({part.subjects.reduce((a, s) => a + s.questions, 0)} questions)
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
          <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl px-5 py-4 mb-5 text-base">
            <ClockIcon className="w-5 h-5 flex-shrink-0" />
            <span>
              <strong>{totalQ} questions</strong> · <strong>{totalMins} minutes</strong> total
              {selected.size === 2 && " — both papers combined"}
            </span>
          </div>
        )}

        {error && <p className="text-red-500 text-sm text-center mb-4 font-medium">{error}</p>}

        <button
          onClick={handleStart}
          disabled={selected.size === 0}
          className="w-full bg-[#1a4731] hover:bg-[#143826] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-2xl transition-colors text-base tracking-wide"
        >
          Begin Exam
        </button>
      </div>
      <Footer />
    </main>
  );
}
