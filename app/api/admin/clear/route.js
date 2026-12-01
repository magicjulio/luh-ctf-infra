import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const secret = searchParams.get("secret");

    // Check against the environment variable
    const adminSecret = process.env.ADMIN_SECRET;

    if (!adminSecret || secret !== adminSecret) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
      const redis = Redis.fromEnv();
      
      // Flush the entire database (this is safe assuming the DB is only used for this CTF)
      await redis.flushdb();
      
      return NextResponse.json({ success: true, message: "Database completely cleared!" });
    } else {
      return NextResponse.json({ error: "Database not configured" }, { status: 500 });
    }
  } catch (error) {
    console.error("Clear DB error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
