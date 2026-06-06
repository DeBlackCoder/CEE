"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ClockIcon, ClipboardIcon, DocumentIcon, UserIcon, CheckIcon, XIcon, ChevronDownIcon, ChevronUpIcon } from "@/components/icons";
import Footer from "@/components/footer";

const OPTS = ["A", "B", "C", "D"] as const;

function fmt(s: number) { return `${Math.floor(s / 60)}m ${s % 60}s`; }

function grade(pct: number) {
  if (pct >= 80) return { g: "A", color: "text-green-600", bar: "bg-green-500", remark: "Excellent — outstanding performance." };
  if (pct >= 70) return { g: "B", color: "text-blue-600",  bar: "bg-blue-500",  remark: "Very good — keep it up." };
  if (pct >= 60) return { g: "C", color: "text-yellow-600",bar: "bg-yellow-500",remark: "Good — room for improvement." };
  if (pct >= 50) return { g: "D", color: "text-orange-500",bar: "bg-orange-400",remark: "Pass — more practice needed." };
  return             { g: "F", color: "text-red-600",   bar: "bg-red-400",   remark: "Fail — keep studying and try again." };
}

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<any>(null);
  const [openSection, setOpenSection] = useState<number | null>(null);
  const [filter, setFilter] = useState<"all" | "correct" | "wrong">("all");

  useEffect(() => {
    const raw = sessionStorage.getItem("cce_result");
    if (!raw) { router.replace("/exam/start"); return; }
    setResult(JSON.parse(raw));
    // Clear the exam lock so the user can start a fresh exam later
    sessionStorage.removeItem("cce_exam_submitted");

    // Push a dummy history entry so the back button lands here first,
    // then redirect to dashboard instead of going back to the exam session
    window.history.pushState(null, "", window.location.href);

    const handlePop = () => {
      router.replace("/dashboard");
    };

    window.addEventListener("popstate", handlePop);
    return () => window.removeEventListener("popstate", handlePop);
  }, [router]);

  if (!result) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-6 h-6 border-2 border-[#1a4731] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const { g, color, bar, remark } = grade(result.percentage);
  const passed = result.percentage >= 50;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Mobile top bar */}
      <div className="bg-[#1a4731] px-4 py-3 flex items-center gap-3 sm:hidden">
        <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
          <span className="text-[#1a4731] text-xs font-black">C</span>
        </div>
        <span className="text-white text-sm font-semibold">CCE Portal — Results</span>
      </div>

      <div className="flex-1 px-4 py-5 sm:px-6 sm:py-10">
        <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">

          {/* Score card */}
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-10 text-center">
            <div className={`text-6xl sm:text-8xl font-black mb-1 sm:mb-2 tracking-tight ${color}`}>{g}</div>
            <p className={`text-3xl sm:text-4xl font-black mb-1 sm:mb-2 ${color}`}>{result.percentage}%</p>
            <p className="text-gray-400 text-sm sm:text-base mb-4 sm:mb-5">{remark}</p>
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
              { label: "Score",     value: `${result.score}/${result.totalQuestions}`, icon: <ClipboardIcon className="w-4 h-4" /> },
              { label: "Papers",    value: result.papers.map((p: string) => p === "paper1" ? "P1" : "P2").join(" + "), icon: <DocumentIcon className="w-4 h-4" /> },
              { label: "Time",      value: fmt(result.timeTaken), icon: <ClockIcon className="w-4 h-4" /> },
              { label: "Candidate", value: result.fullName.split(" ")[0], icon: <UserIcon className="w-4 h-4" /> },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm p-3 sm:p-5 text-center">
                <div className="flex justify-center mb-1.5 text-[#1a4731]">{s.icon}</div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">{s.label}</p>
                <p className="font-bold text-gray-800 text-sm sm:text-base mt-0.5 truncate">{s.value}</p>
              </div>
            ))}
          </div>

          {/* Section bars */}
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-8">
            <h2 className="font-bold text-gray-800 mb-4 sm:mb-6 text-base sm:text-lg tracking-tight">Section Scores</h2>
            <div className="space-y-3 sm:space-y-4">
              {result.sections.map((sec: any, i: number) => {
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

          {/* Overall bar */}
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span className="font-medium">Overall Score</span>
              <span className="font-semibold">{result.score} / {result.totalQuestions}</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className={`h-full rounded-full ${bar}`} style={{ width: `${result.percentage}%` }} />
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-1.5">
              <span>0%</span>
              <span className="text-amber-600 font-medium">Pass: 50%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/dashboard" className="flex-1 border-2 border-[#1a4731] text-[#1a4731] font-semibold py-3 rounded-xl hover:bg-[#1a4731]/5 transition-colors text-center text-sm">
              Dashboard
            </Link>
            <Link
              href="/exam/start"
              onClick={() => {
                sessionStorage.removeItem("cce_result");
                sessionStorage.removeItem("cce_exam_submitted");
              }}
              className="flex-1 bg-[#1a4731] hover:bg-[#143826] text-white font-semibold py-3 rounded-xl transition-colors text-center text-sm"
            >
              Take Another Exam
            </Link>
          </div>

          {/* Section breakdowns */}
          <div className="space-y-3">
            {result.sections.map((sec: any, si: number) => (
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
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                    {/* Filter pills */}
                    <div className="flex gap-2 mb-4 flex-wrap">
                      {(["all", "correct", "wrong"] as const).map((f) => (
                        <button key={f} onClick={() => setFilter(f)}
                          className={`text-xs px-3 py-1.5 rounded-full font-semibold transition-all ${
                            filter === f
                              ? f === "correct" ? "bg-green-600 text-white"
                                : f === "wrong" ? "bg-red-500 text-white"
                                : "bg-gray-800 text-white"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {f === "all" ? `All (${sec.breakdown.length})`
                            : f === "correct" ? `Correct (${sec.breakdown.filter((b: any) => b.correct).length})`
                            : `Wrong (${sec.breakdown.filter((b: any) => !b.correct).length})`
                          }
                        </button>
                      ))}
                    </div>

                    <div className="space-y-3">
                      {sec.breakdown
                        .filter((b: any) => filter === "all" ? true : filter === "correct" ? b.correct : !b.correct)
                        .map((item: any, qi: number) => (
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
