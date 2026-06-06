"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { StoredResult } from "@/lib/types";
import { ClipboardIcon, TrophyIcon, ClockIcon, UserIcon, ChevronRightIcon, BookOpenIcon } from "@/components/icons";
import Footer from "@/components/footer";

function formatDate(d: string | Date) {
  return new Date(d).toLocaleDateString("en-NG", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

function getGrade(pct: number) {
  if (pct >= 80) return { g: "A", color: "text-green-600 bg-green-50 border-green-200" };
  if (pct >= 70) return { g: "B", color: "text-blue-600 bg-blue-50 border-blue-200" };
  if (pct >= 60) return { g: "C", color: "text-yellow-600 bg-yellow-50 border-yellow-200" };
  if (pct >= 50) return { g: "D", color: "text-orange-500 bg-orange-50 border-orange-200" };
  return { g: "F", color: "text-red-600 bg-red-50 border-red-200" };
}

export default function Dashboard() {
  const { user, logout, hydrated } = useAuth();
  const router = useRouter();
  const [results, setResults] = useState<StoredResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!hydrated) return;
    if (!user) { router.replace("/auth"); return; }
    fetch(`/api/results?userId=${user._id}`)
      .then((r) => r.json())
      .then((d) => setResults(d.results ?? []))
      .finally(() => setLoading(false));
  }, [hydrated, user, router]);

  if (!hydrated) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-8 h-8 border-2 border-[#1a4731] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!user) return null;

  const bestScore = results.length ? Math.max(...results.map((r) => r.percentage)) : null;
  const avgScore = results.length
    ? Math.round(results.reduce((a, r) => a + r.percentage, 0) / results.length)
    : null;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Nav */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-3 sm:py-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#1a4731] text-white text-xs font-bold flex items-center justify-center tracking-widest flex-shrink-0">
              CCE
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-gray-800 text-sm sm:text-base leading-tight truncate">{user.fullName}</p>
              <p className="text-xs text-gray-400 leading-tight hidden sm:block">Student Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/exam/start"
              className="bg-[#1a4731] hover:bg-[#143826] text-white text-xs sm:text-sm font-semibold px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl transition-colors whitespace-nowrap"
            >
              + New Exam
            </Link>
            <button
              onClick={() => { logout(); router.push("/auth"); }}
              className="text-xs sm:text-sm text-gray-400 hover:text-gray-600 font-medium whitespace-nowrap"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6 sm:py-10 flex-1 w-full">

        {/* Stats grid */}
        {results.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 mb-6 sm:mb-10">
            {[
              { label: "Exams Taken",   value: results.length,    icon: <ClipboardIcon className="w-5 h-5 sm:w-6 sm:h-6" /> },
              { label: "Best Score",    value: `${bestScore}%`,   icon: <TrophyIcon className="w-5 h-5 sm:w-6 sm:h-6" /> },
              { label: "Average Score", value: `${avgScore}%`,    icon: <BookOpenIcon className="w-5 h-5 sm:w-6 sm:h-6" /> },
              { label: "Last Grade",    value: getGrade(results[0]?.percentage ?? 0).g, icon: <UserIcon className="w-5 h-5 sm:w-6 sm:h-6" /> },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6 text-center">
                <div className="flex justify-center mb-2 sm:mb-3 text-[#1a4731]">{s.icon}</div>
                <p className="text-2xl sm:text-3xl font-black text-[#1a4731]">{s.value}</p>
                <p className="text-xs sm:text-sm text-gray-400 mt-1 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* History */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="px-4 sm:px-8 py-4 sm:py-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-800 text-base sm:text-lg tracking-tight">Exam History</h2>
            <Link href="/exam/start" className="text-[#1a4731] text-xs sm:text-sm font-semibold hover:underline whitespace-nowrap">
              Take New Exam
            </Link>
          </div>

          {loading ? (
            <div className="p-10 sm:p-14 flex justify-center">
              <div className="w-8 h-8 border-2 border-[#1a4731] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : results.length === 0 ? (
            <div className="p-10 sm:p-16 text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4 sm:mb-5 text-gray-400">
                <ClipboardIcon className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <p className="text-gray-600 font-semibold text-sm sm:text-base">No exams taken yet</p>
              <p className="text-gray-400 text-xs sm:text-sm mt-1 mb-5 sm:mb-6">Your results will appear here after your first exam.</p>
              <Link
                href="/exam/start"
                className="inline-block bg-[#1a4731] text-white text-sm font-semibold px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl hover:bg-[#143826] transition-colors"
              >
                Start Your First Exam
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {results.map((r) => {
                const { g, color } = getGrade(r.percentage);
                return (
                  <Link
                    key={String(r._id)}
                    href={`/exam/review/${r._id}`}
                    className="flex items-center gap-3 sm:gap-5 px-4 sm:px-8 py-4 sm:py-5 hover:bg-gray-50 transition-colors group"
                  >
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl border-2 flex items-center justify-center font-black text-base sm:text-lg flex-shrink-0 ${color}`}>
                      {g}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 text-sm sm:text-base">
                        {r.papers.map((p) => p === "paper1" ? "Paper 1" : "Paper 2").join(" + ")}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                        <ClockIcon className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">{formatDate(r.takenAt)}</span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-bold text-gray-800 text-sm sm:text-base">{r.score}/{r.totalQuestions}</p>
                      <p className="text-xs text-gray-400">{r.percentage}%</p>
                    </div>
                    <ChevronRightIcon className="w-4 h-4 text-gray-300 group-hover:text-gray-500 transition-colors flex-shrink-0" />
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
