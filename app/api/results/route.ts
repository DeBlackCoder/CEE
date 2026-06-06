import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { StoredResult } from "@/lib/types";
import { ObjectId } from "mongodb";

export const dynamic = "force-dynamic";

// POST /api/results — save a result
export async function POST(req: NextRequest) {
  const body: StoredResult = await req.json();
  if (!body.userId) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }

  const db = await getDb();
  const col = db.collection<StoredResult>("results");
  const { insertedId } = await col.insertOne({ ...body, takenAt: new Date(body.takenAt) });
  return NextResponse.json({ id: insertedId.toString() });
}

// GET /api/results?userId=xxx
export async function GET(req: NextRequest) {
  const userId = req.nextUrl.searchParams.get("userId");
  if (!userId) {
    return NextResponse.json({ error: "userId required" }, { status: 400 });
  }

  const db = await getDb();
  const col = db.collection("results");
  const results = await col
    .find({ userId })
    .sort({ takenAt: -1 })
    .project({ sections: 0 }) // summary list — no breakdown
    .toArray();

  return NextResponse.json({
    results: results.map((r) => ({ ...r, _id: r._id.toString() })),
  });
}

// GET /api/results/[id] — single result with full breakdown
export async function DELETE(req: NextRequest) {
  // Not needed but prevents 405
  return NextResponse.json({}, { status: 405 });
}
