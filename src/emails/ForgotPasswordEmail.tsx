import * as React from "react";
import { StackSatsBrandedEmail } from "./StackSatsBrandedEmail";

interface ForgotPasswordEmailProps {
  userEmail?: string;
  code?: string;
}

export const ForgotPasswordEmail = ({
  code = "123456"
}: ForgotPasswordEmailProps) =>
<StackSatsBrandedEmail
  preview="Reset Your StackSats Password"
  heading="Reset Password"
  paragraph="Enter this code to reset your StackSats password."
  codeBlock={code}
  subheading="This code will expire in 10 minutes. If you didn't request this, you can ignore the email."
  buttonLabel="Open App"
  buttonHref="https://stacksats.ai" />;



ForgotPasswordEmail.PreviewProps = {
  userEmail: "user@example.com",
  resetUrl: "https://stacksats.ai/reset-password"
} as ForgotPasswordEmailProps;

export default ForgotPasswordEmail;