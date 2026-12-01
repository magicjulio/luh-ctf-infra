import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

export async function GET() {
  try {
    if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
      return NextResponse.json({ submissions: [] });
    }
    
    const redis = Redis.fromEnv();
    const submissions = await redis.lrange("ctf:submissions", 0, 49);

    // kv.lrange returns an array of objects directly if it automatically parses JSON
    // or array of strings. We will safely parse them.
    const parsed = submissions.map(sub => typeof sub === 'string' ? JSON.parse(sub) : sub);
    
    return NextResponse.json({ submissions: parsed });
  } catch (error) {
    console.error("Feed error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
