import { NextResponse } from "next/server";
import { sendPasswordResetEmail } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const { email, code } = await req.json();

    if (!email || !code) {
      return NextResponse.json(
        { error: "Email and code are required" },
        { status: 400 }
      );
    }

    const result = await sendPasswordResetEmail(email, code);

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: "Password reset email sent successfully"
      });
    }


    const rawErr = result.error || "Failed to send password reset email";
    const normalized = /not configured/i.test(rawErr) ?
    "Email service temporarily unavailable. Please try again later." :
    rawErr;
    return NextResponse.json(
      { success: false, error: normalized },
      { status: /not configured/i.test(rawErr) ? 503 : 500 }
    );
  } catch (error) {
    console.error("Error sending password reset email:", error);
    const msg =
    error instanceof Error ?
    error.message :
    typeof error === "string" ?
    error :
    "Unexpected error while sending password reset email";
    return NextResponse.json(
      { success: false, error: msg },
      { status: /not configured/i.test(msg) ? 503 : 500 }
    );
  }
}