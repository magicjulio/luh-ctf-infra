import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import challenges from "@/challenges.json";

// BreachBoard admin portal — server-side credential check.
//
// The flag is handed out ONLY from here, server-side, so it never ships in the
// browser bundle. The intended solve: find the leaked DB (via robots.txt),
// pull the admin's password hash, identify the algorithm from its format
// (40 hex chars → SHA-1), crack it with hashcat + rockyou,
// then log in here as admin.
//
// Only the admin login yields the flag; the cracked decoy accounts do not.
const ADMIN_USER = "admin";
// SHA-1 of the admin password — the same hash that is in the leaked DB dump
// (public/backups/breachboard_users.sql), so the plaintext never lives here.
const ADMIN_PASSWORD_SHA1 = "e68e11be8b70e435c65aef8ba9798ff7775c361e";
// The flag lives in the server-only (gitignored) challenges.json.
const FLAG = challenges.find((c) => c.id === "crack-breachboard")?.flag;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  const username = String(body?.username ?? "").trim();
  const password = String(body?.password ?? "");

  if (!username || !password) {
    return NextResponse.json(
      { error: "Username and password are required." },
      { status: 400 }
    );
  }

  // Small constant-ish delay so trivial online brute-forcing is unattractive;
  // the leaked hash + offline cracking is the intended (and fast) path.
  await new Promise((r) => setTimeout(r, 400));

  if (username.toLowerCase() === ADMIN_USER && createHash("sha1").update(password).digest("hex") === ADMIN_PASSWORD_SHA1) {
    return NextResponse.json({
      success: true,
      role: "admin",
      flag: FLAG,
    });
  }

  return NextResponse.json(
    { error: "Invalid credentials." },
    { status: 401 }
  );
}
