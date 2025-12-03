import * as React from "react";
import { StackSatsBrandedEmail } from "./StackSatsBrandedEmail";

interface VerificationCodeEmailProps {
  userEmail?: string;
  code?: string;
}

export const VerificationCodeEmail = ({
  code = "123456"
}: VerificationCodeEmailProps) =>
<StackSatsBrandedEmail
  preview="Verify Your StackSats Account"
  heading="Verify Your Email"
  paragraph={
  "" +
  "Enter this verification code to complete your StackSats account setup."
  }
  codeBlock={code}
  subheading="This code will expire in 10 minutes. Keep your crypto journey secure!"
  buttonLabel="Open App"
  buttonHref="https://stacksats.ai"
  footerNote="Not seeing this email? Check your spam/junk folder and mark it as 'Not spam' to ensure future delivery." />;



VerificationCodeEmail.PreviewProps = {
  userEmail: "user@example.com",
  code: "123456"
} as VerificationCodeEmailProps;

export default VerificationCodeEmail;