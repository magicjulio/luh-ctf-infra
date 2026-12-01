import { NextResponse } from "next/server";
import { pusherServer } from "@/lib/pusher";
import { Redis } from "@upstash/redis";
import challenges from "@/challenges.json";

export async function POST(request) {
  try {
    const body = await request.json();
    const { username, flag } = body;

    if (!username || !flag) {
      return NextResponse.json({ error: "Username and flag are required" }, { status: 400 });
    }

    // Flag Validation against challenges.json
    const matchedChallenge = challenges.find(c => c.flag === flag);
    
    if (!matchedChallenge) {
      return NextResponse.json({ error: "Incorrect flag! Try again." }, { status: 400 });
    }

    const timestamp = Date.now();
    const submission = {
      id: crypto.randomUUID(),
      username,
      challengeName: matchedChallenge.name,
      timestamp,
    };

    // Keep the last 50 submissions in Redis and track user solves
    try {
      if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
        const redis = Redis.fromEnv();
        
        // Check if user already submitted this specific flag
        const userSolvedKey = `ctf:solved:${username}`;
        const hasSubmitted = await redis.sismember(userSolvedKey, flag);
        
        if (hasSubmitted) {
          return NextResponse.json({ error: "You have already captured this flag!" }, { status: 400 });
        }
        
        // Mark as submitted
        await redis.sadd(userSolvedKey, flag);

        // Add to global feed
        await redis.lpush("ctf:submissions", JSON.stringify(submission));
        await redis.ltrim("ctf:submissions", 0, 49); // Keep only latest 50

      } else {
        console.warn("Vercel KV not configured. Skipping DB save.");
      }
    } catch (dbError) {
      console.error("Database error:", dbError);
      return NextResponse.json({ error: "Database connection failed" }, { status: 500 });
    }

    // Trigger Pusher event
    try {
      if (process.env.NEXT_PUBLIC_PUSHER_KEY) {
        await pusherServer.trigger("ctf-feed", "flag-submitted", submission);
      } else {
        console.warn("Pusher not configured. Skipping event broadcast.");
      }
    } catch (pusherError) {
      console.error("Pusher error:", pusherError);
    }

    return NextResponse.json({ success: true, submission });
  } catch (error) {
    console.error("Submission error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
