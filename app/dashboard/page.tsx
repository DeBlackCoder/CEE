"use client";

import { useEffect, useState } from "react";import { useRouter } from "next/navigation";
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
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-[#1a4731] text-white text-xs font-bold flex items-center justify-center tracking-widest">
              CCE
            </div>
            <div>
              <p className="font-semibold text-gray-800 leading-tight">{user.fullName}</p>
              <p className="text-sm text-gray-400 leading-tight">Student Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/exam/start"
              className="bg-[#1a4731] hover:bg-[#143826] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
            >
              + New Exam
            </Link>
            <button
              onClick={() => { logout(); router.push("/auth"); }}
              className="text-sm text-gray-400 hover:text-gray-600 font-medium"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-8 py-10">

        {/* Stats */}
        {results.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mb-10">
            {[
              { label: "Exams Taken",   value: results.length,    icon: <ClipboardIcon className="w-6 h-6" /> },
              { label: "Best Score",    value: `${bestScore}%`,   icon: <TrophyIcon className="w-6 h-6" /> },
              { label: "Average Score", value: `${avgScore}%`,    icon: <BookOpenIcon className="w-6 h-6" /> },
              { label: "Last Grade",    value: getGrade(results[0]?.percentage ?? 0).g, icon: <UserIcon className="w-6 h-6" /> },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
                <div className="flex justify-center mb-3 text-[#1a4731]">{s.icon}</div>
                <p className="text-3xl font-black text-[#1a4731]">{s.value}</p>
                <p className="text-sm text-gray-400 mt-1 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* History */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="px-8 py-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-800 text-lg tracking-tight">Exam History</h2>
            <Link href="/exam/start" className="text-[#1a4731] text-sm font-semibold hover:underline">
              Take New Exam
            </Link>
          </div>

          {loading ? (
            <div className="p-14 flex justify-center">
              <div className="w-8 h-8 border-2 border-[#1a4731] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : results.length === 0 ? (
            <div className="p-16 text-center">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5 text-gray-400">
                <ClipboardIcon className="w-8 h-8" />
              </div>
              <p className="text-gray-600 font-semibold text-base">No exams taken yet</p>
              <p className="text-gray-400 text-sm mt-1 mb-6">Your results will appear here after your first exam.</p>
              <Link
                href="/exam/start"
                className="inline-block bg-[#1a4731] text-white text-sm font-semibold px-8 py-3 rounded-xl hover:bg-[#143826] transition-colors"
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
                    className="flex items-center gap-5 px-8 py-5 hover:bg-gray-50 transition-colors group"
                  >
                    <div className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center font-black text-lg flex-shrink-0 ${color}`}>
                      {g}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800">
                        {r.papers.map((p) => p === "paper1" ? "Paper 1" : "Paper 2").join(" + ")}
                      </p>
                      <div className="flex items-center gap-1.5 text-sm text-gray-400 mt-0.5">
                        <ClockIcon className="w-3.5 h-3.5" />
                        {formatDate(r.takenAt)}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-bold text-gray-800 text-base">{r.score}/{r.totalQuestions}</p>
                      <p className="text-sm text-gray-400">{r.percentage}%</p>
                    </div>
                    <ChevronRightIcon className="w-5 h-5 text-gray-300 group-hover:text-gray-500 transition-colors" />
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
