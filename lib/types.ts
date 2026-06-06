// ─── Subject / Section Types ────────────────────────────────────────────────

export type SubjectKey =
  | "mathematics"
  | "basic_science"
  | "english"
  | "social_civic"
  | "quantitative"
  | "vocational"
  | "verbal";

export type PaperKey = "paper1" | "paper2";

export const PAPERS: Record<PaperKey, {
  label: string;
  description: string;
  totalQuestions: number;
  timeMinutes: number;
  parts: {
    label: string;
    subjects: { key: SubjectKey; label: string; questions: number }[];
  }[];
}> = {
  paper1: {
    label: "Paper 1",
    description: "Maths, Basic Science, English & Social Studies / Civic Education",
    totalQuestions: 75,
    timeMinutes: 75,
    parts: [
      {
        label: "Part A — Maths & Basic Science",
        subjects: [
          { key: "mathematics",   label: "Mathematics",   questions: 20 },
          { key: "basic_science", label: "Basic Science", questions: 18 },
        ],
      },
      {
        label: "Part B — English & General Knowledge",
        subjects: [
          { key: "english",      label: "English Language",                  questions: 20 },
          { key: "social_civic", label: "Social Studies / Civic Education",  questions: 17 },
        ],
      },
    ],
  },
  paper2: {
    label: "Paper 2",
    description: "Quantitative, Vocational & Verbal Aptitude",
    totalQuestions: 50,
    timeMinutes: 50,
    parts: [
      {
        label: "Part A — Quantitative & Vocational Aptitude",
        subjects: [
          { key: "quantitative", label: "Quantitative Aptitude", questions: 13 },
          { key: "vocational",   label: "Vocational Aptitude",   questions: 12 },
        ],
      },
      {
        label: "Part B — Verbal Aptitude",
        subjects: [
          { key: "verbal", label: "Verbal Aptitude", questions: 25 },
        ],
      },
    ],
  },
};

// ─── Question ───────────────────────────────────────────────────────────────

export interface Question {
  _id: string;
  subject: SubjectKey;
  question: string;
  options: [string, string, string, string];
  answer: "A" | "B" | "C" | "D";
}

// ─── User ───────────────────────────────────────────────────────────────────

export interface User {
  _id?: string;
  fullName: string;
  username: string;       // lowercased fullName, used as unique login key
  passwordHash: string;
  createdAt: Date;
}

// ─── Auth context shape ──────────────────────────────────────────────────────

export interface AuthUser {
  _id: string;
  fullName: string;
  username: string;
}

// ─── Exam Result ─────────────────────────────────────────────────────────────

export interface StoredResult {
  _id?: string;
  userId: string;
  fullName: string;
  papers: PaperKey[];
  totalQuestions: number;
  score: number;
  percentage: number;
  timeTaken: number;
  takenAt: Date;
  sections: SectionResult[];
}

export interface SectionResult {
  subject: SubjectKey;
  label: string;
  score: number;
  total: number;
  breakdown: BreakdownItem[];
}

export interface BreakdownItem {
  question: string;
  options: [string, string, string, string];
  chosen: "A" | "B" | "C" | "D" | null;
  answer: "A" | "B" | "C" | "D";
  correct: boolean;
}
