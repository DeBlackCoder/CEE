import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  // Show which URI format is being used (mask credentials)
  const raw = process.env.MONGODB_URI ?? "";
  const uriType = raw.startsWith("mongodb+srv") ? "SRV (mongodb+srv)" : "Direct (mongodb://)";
  const maskedHost = raw.replace(/\/\/.*?@/, "//***:***@").split("?")[0];

  try {
    const db = await getDb();
    await db.command({ ping: 1 });

    const col = db.collection("questions");
    const total = await col.countDocuments();
    const bySubject = await col
      .aggregate([{ $group: { _id: "$subject", count: { $sum: 1 } } }, { $sort: { _id: 1 } }])
      .toArray();

    return NextResponse.json({
      status: "✅ Connected",
      uriType,
      maskedHost,
      database: db.databaseName,
      questions: {
        total,
        bySubject: Object.fromEntries(bySubject.map((s) => [s._id, s.count])),
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { status: "❌ Failed", uriType, maskedHost, error: message },
      { status: 500 }
    );
  }
}
