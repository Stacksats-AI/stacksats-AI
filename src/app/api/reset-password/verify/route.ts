import { NextResponse } from "next/server";
import { clerkClient } from "@clerk/nextjs/server";
import { resetCodes } from "@/lib/resetCodes";
import { randomUUID } from "crypto";

interface ClerkErrorItem {
  code?: string;
  message?: string;
}
interface ClerkAPIError {
  status?: number;
  errors?: ClerkErrorItem[];
}

function isClerkAPIError(err: unknown): err is ClerkAPIError {
  return (
    typeof err === "object" &&
    err !== null && (
    Array.isArray((err as ClerkAPIError).errors) ||
    typeof (err as ClerkAPIError).status === "number"));

}

export async function POST(req: Request) {
  const traceId = randomUUID();
  console.info("[reset-password/verify:start]", { traceId });
  try {
    const { email, code, newPassword } = await req.json();

    if (!email || !code || !newPassword) {
      console.warn("[reset-password/verify:missing-fields]", {
        traceId,
        email,
        codePresent: !!code,
        newPasswordPresent: !!newPassword
      });
      return NextResponse.json(
        {
          error: "Email, code, and new password are required",
          requestId: traceId
        },
        { status: 400 }
      );
    }


    const storedData = await resetCodes.get(email.toLowerCase());
    if (!storedData) {
      console.warn("[reset-password/verify:code-missing]", { traceId, email });
      return NextResponse.json(
        { error: "Invalid or expired reset code", requestId: traceId },
        { status: 400 }
      );
    }

    if (storedData.code !== code) {
      console.warn("[reset-password/verify:code-mismatch]", { traceId, email });
      return NextResponse.json(
        { error: "Invalid reset code", requestId: traceId },
        { status: 400 }
      );
    }

    if (storedData.expiresAt < Date.now()) {
      await resetCodes.delete(email.toLowerCase());
      console.warn("[reset-password/verify:code-expired]", { traceId, email });
      return NextResponse.json(
        { error: "Reset code has expired", requestId: traceId },
        { status: 400 }
      );
    }


    const client = await clerkClient();
    const users = await client.users.getUserList({
      emailAddress: [email]
    });

    if (users.data.length === 0) {
      console.warn("[reset-password/verify:user-not-found]", {
        traceId,
        email
      });
      return NextResponse.json(
        { error: "User not found", requestId: traceId },
        { status: 404 }
      );
    }

    const userId = users.data[0].id;


    try {
      await client.users.updateUser(userId, {
        password: newPassword
      });
    } catch (clerkError: unknown) {
      console.warn("[reset-password/verify:clerk-update-failed]", {
        traceId,
        email,
        clerkError
      });
      const status =
      isClerkAPIError(clerkError) && typeof clerkError.status === "number" ?
      clerkError.status :
      422;

      let message = "Failed to update password";
      if (
      isClerkAPIError(clerkError) &&
      Array.isArray(clerkError.errors) &&
      clerkError.errors.length > 0)
      {
        const first = clerkError.errors[0];
        if (first?.code === "form_password_validation_failed") {
          message = "Password does not meet complexity requirements";
        } else if (typeof first?.message === "string" && first.message.trim()) {
          message = first.message;
        }
      }
      return NextResponse.json(
        { error: message, requestId: traceId },
        { status }
      );
    }


    try {
      const sessions = await client.sessions.getSessionList({ userId });
      for (const s of sessions.data) {
        try {
          await client.sessions.revokeSession(s.id);
        } catch (revokeErr) {
          console.warn("[reset-password/verify:session-revoke-failed]", {
            traceId,
            sessionId: s.id,
            revokeErr
          });
        }
      }
      console.info("[reset-password/verify:sessions-revoked]", {
        traceId,
        email,
        count: sessions.data.length
      });
    } catch (sessionListErr) {
      console.warn("[reset-password/verify:session-list-failed]", {
        traceId,
        email,
        sessionListErr
      });
    }


    await resetCodes.delete(email.toLowerCase());
    console.info("[reset-password/verify:success]", { traceId, email });

    return NextResponse.json({
      success: true,
      message: "Password successfully reset",
      autoLogin: true,
      requestId: traceId
    });
  } catch (error: unknown) {
    console.error("[reset-password/verify:unhandled]", { traceId, error });
    let status = 500;
    if (isClerkAPIError(error) && typeof error.status === "number") {
      if (error.status >= 400 && error.status < 600) status = error.status;
    }
    let message = "Failed to reset password. Please try again.";
    if (
    isClerkAPIError(error) &&
    Array.isArray(error.errors) &&
    error.errors.length > 0)
    {
      const first = error.errors[0];
      if (first?.code === "form_password_validation_failed") {
        message = "Password does not meet complexity requirements";
      } else if (typeof first?.message === "string" && first.message.trim()) {
        message = first.message;
      }
    } else if (error instanceof Error && error.message.trim()) {
      message = error.message;
    }
    return NextResponse.json(
      {
        success: false,
        error: message,
        requestId: traceId
      },
      { status }
    );
  }
}