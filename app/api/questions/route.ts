import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { SubjectKey, PAPERS, PaperKey } from "@/lib/types";

export const dynamic = "force-dynamic";

// GET /api/questions?papers=paper1,paper2
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const papersParam = searchParams.get("papers") ?? "";
  const selectedPapers = papersParam.split(",").filter((p) => p in PAPERS) as PaperKey[];

  if (selectedPapers.length === 0) {
    return NextResponse.json({ error: "No valid papers selected. Use: paper1, paper2" }, { status: 400 });
  }

  try {
    const db = await getDb();
    const col = db.collection("questions");

    // Build sections: one section per PART (not per subject)
    // Each part combines questions from its subjects
    const sections: { subject: string; label: string; questions: object[] }[] = [];

    for (const paperKey of selectedPapers) {
      const paper = PAPERS[paperKey];

      for (const part of paper.parts) {
        const partQuestions: object[] = [];

        // Fetch & shuffle questions from each subject in this part
        for (const subj of part.subjects) {
          const all = await col
            .find({ subject: subj.key })
            .project({ _id: 1, subject: 1, question: 1, options: 1, answer: 1 })
            .toArray();

          // Fisher-Yates shuffle
          for (let i = all.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [all[i], all[j]] = [all[j], all[i]];
          }

          const picked = all.slice(0, subj.questions).map((q) => ({
            ...q,
            _id: q._id.toString(),
          }));
          partQuestions.push(...picked);
        }

        // Shuffle the combined part questions so subjects are interleaved
        for (let i = partQuestions.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [partQuestions[i], partQuestions[j]] = [partQuestions[j], partQuestions[i]];
        }

        sections.push({
          subject: part.subjects.map((s) => s.key).join("+"),
          label: part.label,
          questions: partQuestions,
        });
      }
    }

    return NextResponse.json({ sections });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
