import { NextResponse } from "next/server";
import { sendWelcomeEmail } from "@/lib/email";



export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json(
        { error: "Email parameter is required" },
        { status: 400 }
      );
    }

    console.log("Attempting to send email to:", email);

    const result = await sendWelcomeEmail(email);

    console.log("Email result:", result);

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: `Welcome email sent to ${email}`,
        data: result.data
      });
    } else {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      );
    }
  } catch (error: unknown) {
    console.error("Fatal error in test-email route:", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    const errorStack = error instanceof Error ? error.stack : undefined;

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
        stack: errorStack
      },
      { status: 500 }
    );
  }
}