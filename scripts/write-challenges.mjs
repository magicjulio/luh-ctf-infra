// Prebuild step: materialise the gitignored challenges.json.
//
// The answer flags must never be committed (this repo is public), but the
// server code imports "@/challenges.json". On Vercel the flags therefore live
// in the CHALLENGES_JSON environment variable (the full JSON array as one
// string); this script writes it to challenges.json before `next build`.
//
// Locally you can skip the variable and keep a hand-made challenges.json
// (copy challenges.example.json and fill in the flags).
import { existsSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const target = fileURLToPath(new URL("../challenges.json", import.meta.url));
const raw = process.env.CHALLENGES_JSON;

function fail(msg) {
  console.error(`[write-challenges] ${msg}`);
  process.exit(1);
}

if (!raw || !raw.trim()) {
  if (existsSync(target)) {
    console.log("[write-challenges] CHALLENGES_JSON not set — using existing challenges.json");
    process.exit(0);
  }
  fail(
    "CHALLENGES_JSON is not set and no challenges.json exists. " +
      "Set CHALLENGES_JSON (Vercel → Project → Settings → Environment Variables) " +
      "or copy challenges.example.json to challenges.json."
  );
}

let challenges;
try {
  challenges = JSON.parse(raw);
} catch (e) {
  fail(`CHALLENGES_JSON is not valid JSON: ${e.message}`);
}

if (!Array.isArray(challenges)) fail("CHALLENGES_JSON must be a JSON array.");
challenges.forEach((c, i) => {
  for (const key of ["id", "name", "flag"]) {
    if (typeof c?.[key] !== "string" || !c[key]) {
      fail(`entry #${i} is missing a non-empty string "${key}".`);
    }
  }
});

writeFileSync(target, JSON.stringify(challenges, null, 2) + "\n");
console.log(`[write-challenges] wrote ${challenges.length} challenges to challenges.json`);
