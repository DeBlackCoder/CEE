"use client";

import { useEffect, useState, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Question, PaperKey, PAPERS } from "@/lib/types";
import { ClockIcon, AlertIcon, CheckIcon, XIcon, ChevronDownIcon } from "@/components/icons";
import Footer from "@/components/footer";

type Opt = "A" | "B" | "C" | "D";
type Answers = Record<string, Opt>;
interface Section { subject: string; label: string; questions: Question[] }

function fmt(s: number) {
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

const PageSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="w-10 h-10 border-2 border-[#1a4731] border-t-transparent rounded-full animate-spin" />
  </div>
);

// Inner component that safely uses useSearchParams inside Suspense
function ExamSessionInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, hydrated } = useAuth();

  const papersParam = searchParams.get("papers") ?? "";
  const papers = papersParam.split(",").filter((p) => p in PAPERS) as PaperKey[];
  const totalTime = papers.reduce((a, p) => a + PAPERS[p].timeMinutes * 60, 0);

  const [sections, setSections] = useState<Section[]>([]);
  const [answers, setAnswers] = useState<Answers>({});
  const [sectionIdx, setSectionIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(totalTime);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const startedAt = useRef(Date.now());
  const examLocked = useRef(false); // true once submit has been triggered

  useEffect(() => {
    if (!hydrated) return;
    if (!user) { router.replace("/auth"); return; }

    // ── Guard: if this exam was already submitted, send to results immediately ──
    if (sessionStorage.getItem("cce_exam_submitted") === "1") {
      // Results are still in sessionStorage — go show them
      if (sessionStorage.getItem("cce_result")) {
        router.replace("/exam/results");
      } else {
        router.replace("/dashboard");
      }
      return;
    }

    if (papers.length === 0) { router.replace("/exam/start"); return; }

    fetch(`/api/questions?papers=${papersParam}`)
      .then((r) => r.json())
      .then((d) => { if (d.error) { setError(d.error); return; } setSections(d.sections); startedAt.current = Date.now(); })
      .catch(() => setError("Failed to load questions."))
      .finally(() => setLoading(false));
  }, [hydrated]);

  // ── Block browser back button and accidental page refresh during exam ──
  useEffect(() => {
    if (loading) return;

    // Push a dummy state so back button hits it first
    window.history.pushState(null, "", window.location.href);

    const handlePop = () => {
      if (examLocked.current) return; // already submitted — let it navigate
      // Push the state back again to trap the back button
      window.history.pushState(null, "", window.location.href);
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (examLocked.current) return;
      e.preventDefault();
      e.returnValue = "Your exam is still in progress. Are you sure you want to leave?";
    };

    window.addEventListener("popstate", handlePop);
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("popstate", handlePop);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [loading]);

  useEffect(() => {
    if (loading || submitting || timeLeft <= 0) {
      if (timeLeft <= 0 && !loading) submit(true);
      return;
    }
    const t = setTimeout(() => setTimeLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  });

  const submit = useCallback(async (auto = false) => {
    if (submitting) return;
    if (!auto && !showConfirm) { setShowConfirm(true); return; }
    setSubmitting(true);
    setShowConfirm(false);

    // Lock the exam immediately — prevents any back-navigation re-entry
    examLocked.current = true;
    sessionStorage.setItem("cce_exam_submitted", "1");

    const timeTaken = Math.floor((Date.now() - startedAt.current) / 1000);
    let totalScore = 0, totalQ = 0;

    const sectionResults = sections.map((sec, si) => {
      const breakdown = sec.questions.map((q, qi) => {
        const chosen = answers[`${si}-${qi}`] ?? null;
        const correct = chosen === q.answer;
        if (correct) totalScore++;
        totalQ++;
        return { question: q.question, options: q.options, chosen, answer: q.answer, correct };
      });
      return { subject: sec.subject, label: sec.label, score: breakdown.filter((b) => b.correct).length, total: sec.questions.length, breakdown };
    });

    const result = {
      userId: user!._id, fullName: user!.fullName, papers,
      totalQuestions: totalQ, score: totalScore,
      percentage: Math.round((totalScore / totalQ) * 100),
      timeTaken, takenAt: new Date(), sections: sectionResults,
    };

    try {
      const res = await fetch("/api/results", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(result) });
      const data = await res.json();
      sessionStorage.setItem("cce_result", JSON.stringify({ ...result, _id: data.id }));
    } catch {
      sessionStorage.setItem("cce_result", JSON.stringify(result));
    }

    // Replace history entry so the session page is no longer in the back stack
    router.replace("/exam/results");
  }, [submitting, showConfirm, sections, answers, user, papers, router]);

  if (!user) return null;

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-10 h-10 border-2 border-[#1a4731] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-500 font-medium">Loading questions…</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-gray-50">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10 max-w-md text-center">
        <div className="w-14 h-14 rounded-full bg-red-100 text-red-500 flex items-center justify-center mx-auto mb-5">
          <AlertIcon className="w-7 h-7" />
        </div>
        <p className="font-bold text-gray-800 text-lg mb-2">Could not load questions</p>
        <p className="text-red-500 text-sm mb-5">{error}</p>
        <button onClick={() => router.push("/exam/start")} className="bg-[#1a4731] text-white px-8 py-3 rounded-xl text-sm font-semibold">
          Go Back
        </button>
      </div>
    </div>
  );

  const sec = sections[sectionIdx];
  const q = sec?.questions[qIdx];
  const totalQuestions = sections.reduce((a, s) => a + s.questions.length, 0);
  const answeredCount = Object.keys(answers).length;
  const OPTS = ["A", "B", "C", "D"] as Opt[];
  const isLowTime = timeLeft <= 300;

  let flatIdx = 0;
  for (let s = 0; s < sectionIdx; s++) flatIdx += sections[s].questions.length;
  flatIdx += qIdx;

  function goNext() {
    if (qIdx < sec.questions.length - 1) { setQIdx(q => q + 1); return; }
    if (sectionIdx < sections.length - 1) { setSectionIdx(s => s + 1); setQIdx(0); }
  }
  function goPrev() {
    if (qIdx > 0) { setQIdx(q => q - 1); return; }
    if (sectionIdx > 0) { const ps = sections[sectionIdx - 1]; setSectionIdx(s => s - 1); setQIdx(ps.questions.length - 1); }
  }

  const isFirst = sectionIdx === 0 && qIdx === 0;
  const isLast = sectionIdx === sections.length - 1 && qIdx === sec.questions.length - 1;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-3 sm:py-4 flex items-center justify-between gap-3 sm:gap-6">
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-[#1a4731] text-sm sm:text-base truncate">{sec.label}</p>
            <p className="text-xs text-gray-400">Q{flatIdx + 1}/{totalQuestions} · {answeredCount} done</p>
          </div>
          <div className={`flex items-center gap-1.5 font-mono font-bold text-sm sm:text-base px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl flex-shrink-0 ${isLowTime ? "bg-red-100 text-red-600 animate-pulse" : "bg-green-100 text-green-700"}`}>
            <ClockIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            {fmt(timeLeft)}
          </div>
          <button onClick={() => submit(false)} className="bg-red-500 hover:bg-red-600 text-white text-xs sm:text-sm font-semibold px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl transition-colors flex-shrink-0">
            Submit
          </button>
        </div>
        <div className="h-1 sm:h-1.5 bg-gray-100">
          <div className="h-full bg-[#1a4731] transition-all" style={{ width: `${((flatIdx + 1) / totalQuestions) * 100}%` }} />
        </div>
      </header>

      <div className="flex flex-col lg:flex-row max-w-6xl mx-auto w-full px-4 sm:px-8 py-4 sm:py-8 gap-4 sm:gap-8 flex-1">
        {/* Question panel */}
        <div className="flex-1 min-w-0">
          {/* Section tabs */}
          <div className="flex items-center gap-2 mb-4 sm:mb-5 flex-wrap">
            {sections.map((s, i) => (
              <button key={i} onClick={() => { setSectionIdx(i); setQIdx(0); }}
                className={`text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-semibold transition-all ${
                  i === sectionIdx ? "bg-[#1a4731] text-white" : "bg-white border border-gray-200 text-gray-500 hover:border-gray-300"
                }`}
              >
                {s.label.split("—")[0].trim()}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm p-4 sm:p-8">
            <div className="flex justify-between text-xs sm:text-sm text-gray-400 mb-4 sm:mb-6">
              <span className="font-semibold uppercase tracking-wider">Q {qIdx + 1} / {sec.questions.length}</span>
              <span className="truncate ml-2">{sec.label}</span>
            </div>

            <p className="text-gray-800 font-medium text-base sm:text-lg leading-relaxed mb-5 sm:mb-8">{q.question}</p>

            <div className="space-y-2.5 sm:space-y-3">
              {OPTS.map((opt, i) => {
                const key = `${sectionIdx}-${qIdx}`;
                const chosen = answers[key] === opt;
                return (
                  <button key={opt} onClick={() => setAnswers((prev) => ({ ...prev, [key]: opt }))}
                    className={`w-full flex items-center gap-3 sm:gap-4 border-2 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-left text-sm sm:text-base transition-all active:scale-[0.99] ${
                      chosen ? "border-[#1a4731] bg-[#1a4731]/5 text-[#1a4731] font-semibold" : "border-gray-200 hover:border-gray-300 text-gray-700"
                    }`}
                  >
                    <span className={`flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                      chosen ? "bg-[#1a4731] text-white" : "bg-gray-100 text-gray-500"
                    }`}>
                      {opt}
                    </span>
                    <span className="flex-1">{q.options[i]}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-3 sm:gap-4 mt-6 sm:mt-10">
              <button disabled={isFirst} onClick={goPrev}
                className="flex-1 border-2 border-gray-200 text-gray-600 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl text-sm font-semibold hover:border-gray-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              {isLast ? (
                <button onClick={() => submit(false)} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 sm:py-3.5 rounded-xl sm:rounded-2xl text-sm font-semibold transition-colors">
                  Submit Exam
                </button>
              ) : (
                <button onClick={goNext} className="flex-1 bg-[#1a4731] hover:bg-[#143826] text-white py-3 sm:py-3.5 rounded-xl sm:rounded-2xl text-sm font-semibold transition-colors">
                  Next
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Navigator — collapsible on mobile, sidebar on desktop */}
        <aside className="lg:w-72">
          <details className="lg:hidden bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <summary className="px-4 py-3 font-semibold text-sm text-gray-700 cursor-pointer list-none flex items-center justify-between">
              <span>Question Navigator ({answeredCount}/{totalQuestions} answered)</span>
              <ChevronDownIcon className="w-4 h-4 text-gray-400" />
            </summary>
            <div className="px-4 pb-4">
              {sections.map((s, si) => (
                <div key={si} className="mb-3">
                  <p className="text-xs text-gray-400 font-semibold mb-1.5 truncate">{s.label.split("—")[1]?.trim() ?? s.label}</p>
                  <div className="grid grid-cols-10 gap-1">
                    {s.questions.map((_, qi) => {
                      const key = `${si}-${qi}`;
                      const isActive = si === sectionIdx && qi === qIdx;
                      return (
                        <button key={qi} onClick={() => { setSectionIdx(si); setQIdx(qi); }}
                          className={`w-7 h-7 rounded-md text-xs font-semibold transition-all ${
                            isActive ? "bg-[#1a4731] text-white"
                            : answers[key] ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {qi + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
              <button onClick={() => submit(false)} className="w-full mt-3 bg-red-600 text-white py-2 rounded-xl text-sm font-semibold">
                Submit Exam
              </button>
            </div>
          </details>

          {/* Desktop sticky sidebar */}
          <div className="hidden lg:block bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sticky top-24">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Navigator</h3>
            {sections.map((s, si) => (
              <div key={si} className="mb-5">
                <p className="text-xs text-gray-400 font-semibold mb-2 truncate">{s.label.split("—")[1]?.trim() ?? s.label}</p>
                <div className="grid grid-cols-6 gap-1.5">
                  {s.questions.map((_, qi) => {
                    const key = `${si}-${qi}`;
                    const isActive = si === sectionIdx && qi === qIdx;
                    return (
                      <button key={qi} onClick={() => { setSectionIdx(si); setQIdx(qi); }}
                        className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all ${
                          isActive ? "bg-[#1a4731] text-white"
                          : answers[key] ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                        }`}
                      >
                        {qi + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="space-y-2 text-sm text-gray-400 mt-2 mb-5">
              <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-sm bg-green-100 border border-green-200" />Answered ({answeredCount})</div>
              <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-sm bg-gray-100 border border-gray-200" />Unanswered ({totalQuestions - answeredCount})</div>
            </div>
            <button onClick={() => submit(false)} className="w-full bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors">
              Submit Exam
            </button>
          </div>
        </aside>
      </div>

      {/* Confirm modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 px-0 sm:px-6">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 sm:p-10 w-full sm:max-w-md text-center">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-100 text-amber-500 flex items-center justify-center mx-auto mb-4 sm:mb-5">
              <AlertIcon className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">Submit Exam?</h2>
            <p className="text-gray-500 text-sm sm:text-base mb-1">
              Answered: <strong>{answeredCount}</strong> / <strong>{totalQuestions}</strong>
            </p>
            {totalQuestions - answeredCount > 0 && (
              <p className="text-red-500 text-sm">{totalQuestions - answeredCount} question(s) unanswered.</p>
            )}
            <div className="flex gap-3 sm:gap-4 mt-6 sm:mt-8">
              <button onClick={() => setShowConfirm(false)} className="flex-1 border-2 border-gray-200 text-gray-600 py-3 rounded-2xl text-sm font-medium">
                Keep Going
              </button>
              <button onClick={() => submit(true)} className="flex-1 bg-red-600 text-white py-3 rounded-2xl text-sm font-semibold">
                Submit Now
              </button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}

// Wrap in Suspense so useSearchParams doesn't break static prerendering
export default function ExamSession() {
  return (
    <Suspense fallback={<PageSpinner />}>
      <ExamSessionInner />
    </Suspense>
  );
}
