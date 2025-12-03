import { NextResponse } from "next/server";
import { clerkClient } from "@clerk/nextjs/server";
import { resetCodes, redis } from "@/lib/resetCodes";
import { sendPasswordResetEmail } from "@/lib/email";


async function checkRateLimit(email: string): Promise<boolean> {
  const key = `ratelimit:reset:${email.toLowerCase()}`;
  const now = Date.now();


  const limitData = await redis.get<string>(key);

  if (!limitData) {

    const data = JSON.stringify({ count: 1, resetAt: now + 15 * 60 * 1000 });
    await redis.setex(key, 15 * 60, data);
    return true;
  }

  let limit: {count: number;resetAt: number;} | null = null;
  try {
    if (typeof limitData === "string") {
      limit = JSON.parse(limitData);
    }
  } catch (e) {
    console.warn("Rate limit data corrupted, resetting:", limitData, e);
    const data = JSON.stringify({ count: 1, resetAt: now + 15 * 60 * 1000 });
    await redis.setex(key, 15 * 60, data);
    return true;
  }

  if (
  !limit ||
  typeof limit.resetAt !== "number" ||
  typeof limit.count !== "number")
  {
    console.warn("Rate limit structure invalid, resetting:", limit);
    const data = JSON.stringify({ count: 1, resetAt: now + 15 * 60 * 1000 });
    await redis.setex(key, 15 * 60, data);
    return true;
  }


  if (limit.resetAt < now) {

    const data = JSON.stringify({ count: 1, resetAt: now + 15 * 60 * 1000 });
    await redis.setex(key, 15 * 60, data);
    return true;
  }


  if (limit.count >= 3) {
    return false;
  }


  limit.count++;
  const ttl = Math.ceil((limit.resetAt - now) / 1000);
  await redis.setex(key, ttl, JSON.stringify(limit));
  return true;
}

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }


    const rateLimitOk = await checkRateLimit(email.toLowerCase());
    if (!rateLimitOk) {
      return NextResponse.json(
        { error: "Too many reset attempts. Please try again in 15 minutes." },
        { status: 429 }
      );
    }


    const client = await clerkClient();
    const users = await client.users.getUserList({
      emailAddress: [email]
    });

    if (users.data.length === 0) {
      return NextResponse.json(
        { error: "No account found with this email" },
        { status: 404 }
      );
    }


    const code = Math.floor(100000 + Math.random() * 900000).toString();


    const expiresAt = Date.now() + 10 * 60 * 1000;
    await resetCodes.set(email.toLowerCase(), { code, email, expiresAt });


    const emailResult = await sendPasswordResetEmail(email, code);
    if (!emailResult.success) {
      const raw = emailResult.error || "Failed to send reset email";

      const message = /not configured/i.test(raw) ?
      "Email service unavailable. Please try again later." :
      /rate/i.test(raw) ?
      "Email rate limit reached. Try again in a few minutes." :
      raw;
      return NextResponse.json(
        { success: false, error: message },
        { status: /unavailable|not configured/i.test(message) ? 503 : 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Password reset code sent to your email"
    });
  } catch (error) {
    console.error("Error initiating password reset:", error);
    return NextResponse.json(
      {
        success: false,
        error:
        error instanceof Error ?
        error.message :
        "Failed to initiate password reset. Please try again."
      },
      { status: 500 }
    );
  }
}