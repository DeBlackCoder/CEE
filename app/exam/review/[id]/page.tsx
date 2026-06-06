"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckIcon, XIcon, ChevronDownIcon, ChevronUpIcon } from "@/components/icons";
import Footer from "@/components/footer";

const OPTS = ["A", "B", "C", "D"] as const;

function grade(pct: number) {
  if (pct >= 80) return { g: "A", color: "text-green-600", bar: "bg-green-500" };
  if (pct >= 70) return { g: "B", color: "text-blue-600",  bar: "bg-blue-500"  };
  if (pct >= 60) return { g: "C", color: "text-yellow-600",bar: "bg-yellow-500"};
  if (pct >= 50) return { g: "D", color: "text-orange-500",bar: "bg-orange-400"};
  return             { g: "F", color: "text-red-600",   bar: "bg-red-400"  };
}

function fmt(s: number) { return `${Math.floor(s / 60)}m ${s % 60}s`; }

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString("en-NG", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default function ReviewPage(props: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [openSection, setOpenSection] = useState<number | null>(0);

  useEffect(() => {
    props.params.then(({ id }) => {
      fetch(`/api/results/${id}`)
        .then((r) => r.json())
        .then((d) => { if (d.result) setResult(d.result); else router.replace("/dashboard"); })
        .finally(() => setLoading(false));
    });
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-6 h-6 border-2 border-[#1a4731] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!result) return null;

  const { g, color, bar } = grade(result.percentage);
  const passed = result.percentage >= 50;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Mobile top bar */}
      <div className="bg-[#1a4731] px-4 py-3 flex items-center gap-3 sm:hidden">
        <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
          <span className="text-[#1a4731] text-xs font-black">C</span>
        </div>
        <span className="text-white text-sm font-semibold">CCE Portal — Review</span>
      </div>

      <div className="flex-1 px-4 py-5 sm:px-6 sm:py-10">
        <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">

          <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 font-medium">
            &larr; Back to Dashboard
          </Link>

          {/* Header card */}
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-10 text-center">
            <p className="text-xs sm:text-sm text-gray-400 mb-2 sm:mb-3 font-medium">{fmtDate(result.takenAt)}</p>
            <div className={`text-6xl sm:text-7xl font-black mb-1 tracking-tight ${color}`}>{g}</div>
            <p className={`text-2xl sm:text-3xl font-black ${color}`}>{result.percentage}%</p>
            <p className="text-gray-400 text-sm mt-2 mb-4 sm:mb-5">{result.fullName}</p>
            <span className={`inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full font-bold text-sm ${passed ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
              {passed
                ? <><CheckIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> PASSED</>
                : <><XIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> FAILED</>
              }
            </span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
            {[
              { label: "Score",    value: `${result.score}/${result.totalQuestions}` },
              { label: "Papers",   value: result.papers.map((p: string) => p === "paper1" ? "P1" : "P2").join(" + ") },
              { label: "Time",     value: fmt(result.timeTaken) },
              { label: "Sections", value: result.sections?.length ?? "—" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm p-3 sm:p-5 text-center">
                <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">{s.label}</p>
                <p className="font-bold text-gray-800 text-sm sm:text-base mt-1">{s.value}</p>
              </div>
            ))}
          </div>

          {/* Section score bars */}
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-8">
            <h2 className="font-bold text-gray-800 mb-4 sm:mb-6 text-base sm:text-lg tracking-tight">Section Scores</h2>
            <div className="space-y-3 sm:space-y-4">
              {result.sections?.map((sec: any, i: number) => {
                const pct = Math.round((sec.score / sec.total) * 100);
                const { color: sc, bar: sb } = grade(pct);
                return (
                  <div key={i}>
                    <div className="flex justify-between text-xs sm:text-sm mb-1.5">
                      <span className="text-gray-600 font-medium truncate pr-2">{sec.label}</span>
                      <span className={`font-bold flex-shrink-0 ${sc}`}>{sec.score}/{sec.total} ({pct}%)</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${sb} transition-all`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Breakdowns */}
          <div className="space-y-3">
            {result.sections?.map((sec: any, si: number) => (
              <div key={si} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <button
                  onClick={() => setOpenSection(openSection === si ? null : si)}
                  className="w-full flex items-center justify-between px-4 sm:px-6 py-4 text-left"
                >
                  <span className="font-semibold text-gray-800 text-sm">{sec.label} — Review</span>
                  {openSection === si
                    ? <ChevronUpIcon className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    : <ChevronDownIcon className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  }
                </button>

                {openSection === si && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6 space-y-3">
                    {sec.breakdown?.map((item: any, qi: number) => (
                      <div key={qi} className={`border rounded-xl p-3 sm:p-4 ${item.correct ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}>
                        <div className="flex gap-2 sm:gap-3">
                          <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${item.correct ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}>
                            {item.correct ? <CheckIcon className="w-3 h-3" /> : <XIcon className="w-3 h-3" />}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-800 mb-2">
                              <span className="text-gray-400 mr-1 font-normal">Q{qi + 1}.</span>
                              {item.question}
                            </p>
                            <div className="grid grid-cols-1 gap-1.5">
                              {OPTS.map((opt, i) => {
                                const isCorrect = opt === item.answer;
                                const isChosen = opt === item.chosen;
                                return (
                                  <div key={opt} className={`flex items-center gap-2 text-xs px-3 py-2 rounded-lg font-medium ${
                                    isCorrect ? "bg-green-200 text-green-800"
                                    : isChosen && !isCorrect ? "bg-red-200 text-red-800"
                                    : "bg-white/70 text-gray-500"
                                  }`}>
                                    <span className="font-bold w-4 flex-shrink-0">{opt}.</span>
                                    <span className="flex-1">{item.options[i]}</span>
                                    {isCorrect && <CheckIcon className="w-3 h-3 ml-auto flex-shrink-0" />}
                                    {isChosen && !isCorrect && <XIcon className="w-3 h-3 ml-auto flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            {!item.correct && (
                              <p className="text-xs text-gray-500 mt-2">
                                {item.chosen
                                  ? <>You chose <strong>{item.chosen}</strong> — correct: <strong>{item.answer}</strong></>
                                  : <>Not answered — correct: <strong>{item.answer}</strong></>
                                }
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
