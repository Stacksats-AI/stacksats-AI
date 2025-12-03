import { NextResponse } from "next/server";
import { sendPasswordResetEmail } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const { email, resetUrl } = await req.json();

    if (!email || !resetUrl) {
      return NextResponse.json(
        { error: "Email and reset URL are required" },
        { status: 400 }
      );
    }

    const result = await sendPasswordResetEmail(email, resetUrl);

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: "Password reset email sent successfully"
      });
    } else {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error sending password reset email:", error);
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}