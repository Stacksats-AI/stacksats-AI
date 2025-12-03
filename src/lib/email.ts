import { Resend } from "resend";
import { WelcomeEmail } from "@/emails/WelcomeEmail";
import { VerificationCodeEmail } from "@/emails/VerificationCodeEmail";
import { ForgotPasswordEmail } from "@/emails/ForgotPasswordEmail";
import { NotificationEmail } from "@/emails/NotificationEmail";


const RESEND_KEY = process.env.RESEND_API_KEY;
const resend = RESEND_KEY ? new Resend(RESEND_KEY) : null;

function extractErrorMessage(err: unknown): string {
  if (!err) return "Unknown email error";
  if (typeof err === "string") return err;
  if (err instanceof Error) return err.message;
  try {
    return JSON.stringify(err);
  } catch {
    return "Email service error";
  }
}

export async function sendWelcomeEmail(email: string) {
  if (!resend) {
    return { success: false, error: "Email service is not configured." };
  }
  try {
    const { data, error } = await resend.emails.send({
      from: "StackSats <noreply@nextshift.nl>",
      to: [email],
      subject: "Welcome to StackSats - Your Account is Ready! 🎉",
      react: WelcomeEmail({ userEmail: email })
    });
    if (error) {
      const msg = extractErrorMessage(error);
      console.error("Error sending welcome email:", msg);
      return { success: false, error: msg };
    }
    return { success: true, data };
  } catch (err) {
    const msg = extractErrorMessage(err);
    console.error("Error sending welcome email:", msg);
    return { success: false, error: msg };
  }
}

export async function sendVerificationEmail(email: string, code: string) {
  if (!resend) {
    return { success: false, error: "Email service is not configured." };
  }
  try {
    const { data, error } = await resend.emails.send({
      from: "StackSats <noreply@nextshift.nl>",
      to: [email],
      subject: "Verify Your StackSats Account",
      react: VerificationCodeEmail({ userEmail: email, code })
    });
    if (error) {
      const msg = extractErrorMessage(error);
      console.error("Error sending verification email:", msg);
      return { success: false, error: msg };
    }
    return { success: true, data };
  } catch (err) {
    const msg = extractErrorMessage(err);
    console.error("Error sending verification email:", msg);
    return { success: false, error: msg };
  }
}

export async function sendPasswordResetEmail(email: string, code: string) {
  if (!resend) {
    return { success: false, error: "Email service is not configured." };
  }
  try {
    const { data, error } = await resend.emails.send({
      from: "StackSats <noreply@nextshift.nl>",
      to: [email],
      subject: "Reset Your StackSats Password",
      react: ForgotPasswordEmail({ userEmail: email, code })
    });
    if (error) {
      const msg = extractErrorMessage(error);
      console.error("Error sending password reset email:", msg);
      return { success: false, error: msg };
    }
    return { success: true, data };
  } catch (err) {
    const msg = extractErrorMessage(err);
    console.error("Error sending password reset email:", msg);
    return { success: false, error: msg };
  }
}


export async function sendGenericNotificationEmail(params: {
  email: string;
  subject: string;
  message: string;
  ctaUrl?: string;
  ctaLabel?: string;
}) {
  if (!resend) {
    return { success: false, error: "Email service is not configured." };
  }
  try {
    const { data, error } = await resend.emails.send({
      from: "StackSats <noreply@nextshift.nl>",
      to: [params.email],
      subject: params.subject,
      react: NotificationEmail({
        userEmail: params.email,
        subject: params.subject,
        message: params.message,
        ctaUrl: params.ctaUrl,
        ctaLabel: params.ctaLabel
      })
    });
    if (error) {
      const msg = extractErrorMessage(error);
      console.error("Error sending notification email:", msg);
      return { success: false, error: msg };
    }
    return { success: true, data };
  } catch (err) {
    const msg = extractErrorMessage(err);
    console.error("Error sending notification email:", msg);
    return { success: false, error: msg };
  }
}