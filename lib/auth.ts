import { createHash } from "crypto";
import { getDb } from "./mongodb";
import { User } from "./types";

export function hashPassword(password: string): string {
  return createHash("sha256").update(password + "cce_salt_2025").digest("hex");
}

export async function createUser(
  fullName: string,
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const db = await getDb();
  const col = db.collection<User>("users");

  const username = fullName.trim().toLowerCase();
  const existing = await col.findOne({ username });
  if (existing) return { ok: false, error: "This name is already taken. Choose a different name." };

  await col.insertOne({
    fullName: fullName.trim(),
    username,
    passwordHash: hashPassword(password),
    createdAt: new Date(),
  });

  return { ok: true };
}

export async function loginUser(
  fullName: string,
  password: string
): Promise<{ ok: boolean; user?: Omit<User, "passwordHash">; error?: string }> {
  const db = await getDb();
  const col = db.collection<User>("users");

  const username = fullName.trim().toLowerCase();
  const user = await col.findOne({ username });
  if (!user) return { ok: false, error: "No account found with that name." };

  if (user.passwordHash !== hashPassword(password)) {
    return { ok: false, error: "Incorrect password." };
  }

  return {
    ok: true,
    user: {
      _id: user._id?.toString(),
      fullName: user.fullName,
      username: user.username,
      createdAt: user.createdAt,
    },
  };
}
