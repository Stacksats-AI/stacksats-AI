import { NextResponse } from "next/server";
import { sendWelcomeEmail } from "@/lib/email";
import { Redis } from "@upstash/redis";


const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
const redis =
redisUrl && redisToken ?
new Redis({ url: redisUrl, token: redisToken }) :
null;

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const key = `welcome_sent:${email.toLowerCase()}`;
    if (redis) {
      const already = await redis.get<string | null>(key);
      if (already === "1") {
        return NextResponse.json({
          success: true,
          message: "Welcome email already sent"
        });
      }
    }

    const result = await sendWelcomeEmail(email);
    if (!result.success) {
      const raw = result.error || "Failed to send welcome email";
      const normalized = /not configured/i.test(raw) ?
      "Email service unavailable. Welcome email skipped." :
      raw;
      return NextResponse.json(
        { success: false, error: normalized },
        { status: /not configured/i.test(raw) ? 503 : 500 }
      );
    }

    if (redis) {
      await redis.set(key, "1", { ex: 60 * 60 * 24 * 30 });
    }

    return NextResponse.json({ success: true, message: "Welcome email sent" });
  } catch (err) {
    console.error("Error sending welcome email:", err);
    const msg = err instanceof Error ? err.message : "Unexpected error";
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}