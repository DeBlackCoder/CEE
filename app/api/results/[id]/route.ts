import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export const dynamic = "force-dynamic";

export async function GET(_req: NextRequest, props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  try {
    const db = await getDb();
    const col = db.collection("results");
    const result = await col.findOne({ _id: new ObjectId(id) });
    if (!result) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ result: { ...result, _id: result._id.toString() } });
  } catch {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }
}
