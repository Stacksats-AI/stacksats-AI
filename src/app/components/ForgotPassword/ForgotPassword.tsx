"use client";

import React, { useState, useEffect } from "react";
import SmartImage from "../SmartImage/SmartImage";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import Link from "next/link";
import { useSignIn } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { validateEmail } from "@/lib/validation";
import useOnlineStatus from "@/lib/useOnlineStatus";
import { requestWithRetry } from "@/lib/network";

const ForgotPassword = () => {
  const { isLoaded, signIn } = useSignIn();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resetStep, setResetStep] = useState<"email" | "code" | "complete">(
    "email"
  );
  const [resendCooldown, setResendCooldown] = useState(0);
  const [resendStatus, setResendStatus] = useState<
    "idle" | "sending" | "sent" | "error">(
    "idle");
  const online = useOnlineStatus();
  const router = useRouter();
  const redirectTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);


  React.useEffect(() => {
    return () => {
      if (redirectTimeoutRef.current) {
        clearTimeout(redirectTimeoutRef.current);
      }
    };
  }, []);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };


  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setInterval(() => {
      setResendCooldown((c) => c > 0 ? c - 1 : 0);
    }, 1000);
    return () => clearInterval(t);
  }, [resendCooldown]);


  interface PasswordStrength {
    score: number;
    label: string;
    suggestions: string[];
  }

  const evaluatePassword = (pw: string): PasswordStrength => {
    if (!pw) {
      return { score: 0, label: "", suggestions: [] };
    }
    let score = 0;
    const suggestions: string[] = [];
    const length = pw.length;
    const hasLower = /[a-z]/.test(pw);
    const hasUpper = /[A-Z]/.test(pw);
    const hasNumber = /[0-9]/.test(pw);
    const hasSymbol = /[^A-Za-z0-9]/.test(pw);


    if (length >= 12) score += 2;else
    if (length >= 10) score += 1;else
    suggestions.push("Use at least 12 characters");

    const varietyCount = [hasLower, hasUpper, hasNumber, hasSymbol].filter(
      Boolean
    ).length;
    if (varietyCount >= 4) score += 2;else
    if (varietyCount >= 3) score += 1;
    if (!hasUpper) suggestions.push("Add uppercase letters");
    if (!hasLower) suggestions.push("Add lowercase letters");
    if (!hasNumber) suggestions.push("Add numbers");
    if (!hasSymbol) suggestions.push("Add symbols (e.g. !@#)");


    if (/([A-Za-z])\1{2,}/.test(pw))
    suggestions.push("Avoid repeating characters");
    if (/^(?:[A-Za-z]+\d+|\d+[A-Za-z]+)$/.test(pw) && length < 14)
    suggestions.push("Mix letters, numbers & symbols more");
    if (/password|qwerty|abc|1234|admin|user/i.test(pw))
    suggestions.push("Avoid common words");

    if (score > 4) score = 4;
    const label = ["Very Weak", "Weak", "Fair", "Strong", "Very Strong"][score];
    return { score, label, suggestions };
  };

  const passwordStrength = evaluatePassword(newPassword);


  interface ResetInitiateResponse {
    success?: boolean;
    message?: string;
    error?: string;
  }
  interface ResetVerifyResponse {
    success?: boolean;
    message?: string;
    error?: string;
    autoLogin?: boolean;
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isLoaded) return;


    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
      setError(emailValidation.error || "Invalid email");
      return;
    }

    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      const response = await requestWithRetry("/api/reset-password/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });


      let data: ResetInitiateResponse | null = null;
      const contentType = response.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        try {
          data = await response.json();
        } catch (parseErr) {
          console.warn("Failed to parse JSON for initiate endpoint", parseErr);
        }
      } else {
        const text = await response.text();
        data = { error: text };
      }

      if (!response.ok) {
        const status = response.status;
        const rawMsg =
        data?.error || data?.message || "Failed to send reset code";
        let userMessage = rawMsg;
        switch (status) {
          case 429:
            userMessage =
            "Too many attempts. Please wait 15 minutes and try again.";
            break;
          case 404:
            userMessage = "No account found with that email.";
            break;
          case 400:
            userMessage = rawMsg.includes("Email") ?
            "Invalid email address." :
            rawMsg;
            break;
          default:
            if (status >= 500)
            userMessage = "Server error. Please try again shortly.";
        }
        setError(userMessage);
        return;
      }

      setResetStep("code");
      setSuccess("Password reset code sent to your email!");
    } catch (err) {
      console.error("Error sending reset code:", err);
      if (err instanceof TypeError) {
        setError("Network error. Please check your connection and try again.");
      } else {
        setError("Failed to send reset code. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isLoaded || !signIn) return;

    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      const response = await requestWithRetry("/api/reset-password/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code, newPassword })
      });


      let data: ResetVerifyResponse | null = null;
      const contentType = response.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        try {
          data = await response.json();
        } catch (parseErr) {
          console.warn("Failed to parse JSON for verify endpoint", parseErr);
        }
      } else {
        const text = await response.text();
        data = { error: text };
      }

      if (!response.ok) {
        const status = response.status;
        const rawMsg =
        data?.error || data?.message || "Failed to reset password";
        let userMessage = rawMsg;
        switch (status) {
          case 404:
            userMessage = "Account not found.";
            break;
          case 400:
          case 422:{
              const lower = rawMsg.toLowerCase();
              if (lower.includes("code")) {
                userMessage = "Invalid or expired reset code.";
              } else if (
              lower.includes("breach") ||
              lower.includes("compromised"))
              {
                userMessage = "Password is too weak. Pick a stronger one.";
              } else if (lower.includes("password")) {
                userMessage = "Password requirements not met.";
              }
              break;
            }
          default:
            if (status >= 500)
            userMessage = "Server error. Please try again shortly.";
        }
        setError(userMessage);
        return;
      }


      if (data?.autoLogin && signIn) {
        try {
          setSuccess("Password reset successful. Signing you in...");
          const signInResult = await signIn.create({
            identifier: email,
            password: newPassword
          });
          if (signInResult.status === "complete") {
            router.replace("/alerts");
            return;
          } else {
            console.warn("Unexpected signIn status", signInResult.status);
          }
        } catch (autoErr) {
          console.warn("Auto login after reset failed", autoErr);
          setSuccess("");
          setError("Password updated. Please log in manually.");
          router.replace("/Log-in");
          return;
        }
      }

      setResetStep("complete");
      setSuccess("Password successfully reset! Redirecting to login...");
      redirectTimeoutRef.current = setTimeout(() => {
        router.replace("/Log-in");
      }, 2000);
    } catch (err) {
      console.error("Error resetting password:", err);
      if (err instanceof TypeError) {
        setError("Network error. Please check your connection and try again.");
      } else {
        setError("Failed to reset password. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="relative flex h-full min-h-[100svh] w-fit flex-col items-center justify-center *:overflow-x-hidden">
      <div className="bg-background-secondary relative flex h-full w-full flex-col items-center justify-center rounded-xl px-6 pt-2 pb-6 shadow-lg">
        <div className="mb-6 flex h-full w-full items-center justify-center">
          <SmartImage
            src="/favicon.svg"
            alt="StackSats Logo"
            width={40}
            height={40}
            loadingStrategy="important"
            imageType="logo"
            className="relative z-10 inline-block h-14 w-14 align-middle md:h-12 md:w-12 lg:h-20 lg:w-20" />

        </div>

        {resetStep === "email" &&
        <form
          onSubmit={handleEmailSubmit}
          className="flex w-full flex-col items-start justify-center space-y-2 text-center">

            <div className="mb-4 w-full text-center">
              <h2 className="mb-2 text-2xl font-bold text-white">
                Forgot Password?
              </h2>
              <p className="text-sm text-gray-300">
                Enter your email address and we&apos;ll send you a reset code.
              </p>
            </div>

            {error &&
          <div className="w-full rounded border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-500">
                {error === "Choose a different password (found in breach)." ?
            "Password is too weak. Pick a stronger one." :
            error}
              </div>
          }

            {success &&
          <div className="w-full rounded border border-green-500/20 bg-green-500/10 px-3 py-2 text-sm text-green-500">
                {success}
              </div>
          }

            <span className="text-secondary font-bold">Email Address</span>
            <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
            className="text-background-secondary w-full rounded border border-gray-300 bg-[#E0E0E0] px-3 py-2 focus:border-blue-500 focus:outline-none disabled:opacity-50" />


            
            <div id="clerk-captcha" className="w-full" />

            <div className="flex w-full flex-col items-center justify-center pt-24">
              <button
              type="submit"
              disabled={isLoading || !isLoaded || !online}
              className="w-fit transform cursor-pointer rounded-3xl bg-[#FF9400] px-6 py-2 text-base font-semibold text-white transition-all duration-300 ease-in-out hover:scale-[1.02] hover:bg-[#E6850A] hover:shadow-lg hover:shadow-[#FF9400]/30 focus:ring-4 focus:ring-[#FF9400]/50 focus:outline-none active:scale-[0.98] active:duration-75 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100">

                {isLoading ?
              "Sending..." :
              !online ?
              "Offline" :
              "Send Reset Code"}
              </button>
              {!online &&
            <p
              className="mt-3 text-[10px] font-semibold text-yellow-400"
              aria-live="polite">

                  Offline. Reconnect to request a code.
                </p>
            }
              <div className="pt-6 text-center text-wrap">
                <span className="block text-[10px] leading-relaxed font-semibold text-white">
                  This site is protected by reCAPTCHA and the Google <br />
                  <Link
                  href="/privacy-policy"
                  className="cursor-pointer text-blue-400 underline hover:text-blue-300">

                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                  href="/terms-of-service"
                  className="cursor-pointer text-blue-400 underline hover:text-blue-300">

                    Terms of Service
                  </Link>{" "}
                  apply.
                </span>
              </div>
            </div>
          </form>
        }

        {resetStep === "code" &&
        <form
          onSubmit={handlePasswordReset}
          className="flex w-full flex-col items-center justify-center space-y-2 text-center">

            <div className="mb-4 w-full text-center">
              <h2 className="mb-2 text-2xl font-bold text-white">
                Reset Password
              </h2>
              <p className="mb-4 text-sm text-gray-300">
                Enter the code we sent to <strong>{email}</strong>
              </p>
            </div>

            {error &&
          <div className="w-full rounded border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-500">
                {error}
              </div>
          }

            {success &&
          <div className="w-full rounded border border-green-500/20 bg-green-500/10 px-3 py-2 text-sm text-green-500">
                {success}
              </div>
          }

            <span className="text-secondary font-bold">Reset Code</span>
            <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
            placeholder="Enter 6-digit code"
            maxLength={6}
            disabled={isLoading}
            className="text-background-secondary w-full rounded border border-gray-300 bg-[#E0E0E0] px-3 py-2 focus:border-blue-500 focus:outline-none disabled:opacity-50" />


            <div className="flex w-full items-center justify-between pt-4">
              <span className="text-secondary font-bold">New Password</span>
            </div>

            <div className="relative w-full">
              <input
              type={showPassword ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={8}
              disabled={isLoading}
              className="text-background-secondary w-full rounded border border-gray-300 bg-[#E0E0E0] px-3 py-2 pr-10 focus:border-blue-500 focus:outline-none disabled:opacity-50" />

              <button
              type="button"
              onClick={togglePasswordVisibility}
              disabled={isLoading}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-800 hover:text-black focus:outline-none disabled:opacity-50">

                {showPassword ?
              <AiFillEyeInvisible size={20} /> :

              <AiFillEye size={20} />
              }
              </button>
            </div>

            {newPassword &&
          <div className="w-full text-left">
                <div className="mt-2 flex items-center space-x-2">
                  <div className="h-2 flex-1 overflow-hidden rounded bg-gray-300">
                    <div
                  className={
                  "h-full transition-all duration-300 " + (
                  passwordStrength.score <= 1 ?
                  "w-1/5 bg-red-500" :
                  passwordStrength.score === 2 ?
                  "w-2/5 bg-yellow-500" :
                  passwordStrength.score === 3 ?
                  "w-4/5 bg-blue-500" :
                  "w-full bg-green-500")
                  } />

                  </div>
                  <span
                className={
                "text-xs font-semibold " + (
                passwordStrength.score <= 1 ?
                "text-red-500" :
                passwordStrength.score === 2 ?
                "text-yellow-500" :
                passwordStrength.score === 3 ?
                "text-blue-500" :
                "text-green-500")
                }>

                    {passwordStrength.label}
                  </span>
                </div>
                {passwordStrength.score < 3 &&
            passwordStrength.suggestions.length > 0 &&
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-gray-300">
                      {passwordStrength.suggestions.slice(0, 3).map((s) =>
              <li key={s}>{s}</li>
              )}
                    </ul>
            }
              </div>
          }

            <div className="flex w-full flex-col items-center justify-center pt-24">
              <button
              type="submit"
              disabled={
              isLoading || !isLoaded || code.length !== 6 || !online
              }
              className="w-fit transform cursor-pointer rounded-3xl bg-[#FF9400] px-6 py-2 text-base font-semibold text-white transition-all duration-300 ease-in-out hover:scale-[1.02] hover:bg-[#E6850A] hover:shadow-lg hover:shadow-[#FF9400]/30 focus:ring-4 focus:ring-[#FF9400]/50 focus:outline-none active:scale-[0.98] active:duration-75 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100">

                {isLoading ?
              "Resetting..." :
              !online ?
              "Offline" :
              "Reset Password"}
              </button>
              {!online &&
            <p
              className="mt-3 text-[10px] font-semibold text-yellow-400"
              aria-live="polite">

                  Offline. Reconnect to submit reset.
                </p>
            }

              <button
              type="button"
              onClick={async () => {
                if (!online || resendCooldown > 0) return;
                setResendStatus("sending");
                setError("");
                try {
                  const response = await requestWithRetry(
                    "/api/reset-password/initiate",
                    {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ email })
                    }
                  );
                  if (!response.ok) {
                    setResendStatus("error");
                    setError("Failed to resend code.");
                  } else {
                    setResendStatus("sent");
                    setResendCooldown(30);
                    setSuccess("Reset code resent. Check your inbox.");
                  }
                } catch (err) {
                  console.error("Resend code network error", err);
                  setResendStatus("error");
                  setError("Network error while resending code.");
                }
              }}
              disabled={
              isLoading ||
              resendCooldown > 0 ||
              resendStatus === "sending" ||
              !online
              }
              className="mt-4 text-xs font-semibold text-blue-400 underline hover:text-blue-300 disabled:opacity-50"
              aria-live="polite">

                {resendStatus === "sending" ?
              "Sending code..." :
              resendCooldown > 0 ?
              `Resend in ${resendCooldown}s` :
              !online ?
              "Offline" :
              "Resend code"}
              </button>
              {resendStatus === "sent" &&
            <span className="text-xs text-green-500" aria-live="polite">
                  Code resent.
                </span>
            }
              {resendStatus === "error" && error &&
            <span className="text-xs text-red-500" aria-live="assertive">
                  {error}
                </span>
            }

              <button
              type="button"
              onClick={() => {
                setResetStep("email");
                setCode("");
                setNewPassword("");
                setError("");
                setSuccess("");
                setResendStatus("idle");
                setResendCooldown(0);
              }}
              disabled={isLoading}
              className="pt-6 text-sm text-blue-400 underline hover:text-blue-300 disabled:opacity-50">

                Back to email
              </button>
            </div>
          </form>
        }

        {resetStep === "complete" &&
        <div className="flex w-full flex-col items-center justify-center space-y-4 text-center">
            <div className="mb-4">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
                <svg
                className="h-8 w-8 text-green-500"
                fill="currentColor"
                viewBox="0 0 20 20">

                  <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd" />

                </svg>
              </div>
              <h2 className="mb-2 text-2xl font-bold text-white">
                Password Reset Complete!
              </h2>
              <p className="text-sm text-gray-300">
                Redirecting you to login...
              </p>
            </div>
          </div>
        }

        <div className="absolute top-6 right-6">
          <Link href="/">
            <SmartImage
              src="/close.svg"
              alt="Close"
              width={20}
              height={20}
              loadingStrategy="important"
              imageType="logo"
              className="relative z-10 inline-block h-6 w-6 align-middle" />

          </Link>
        </div>
      </div>

      <div className="pt-6 text-center text-wrap">
        <span className="font-semibold text-black">
          Remember your password?{" "}
          <Link href="/Log-in" className="text-blue-400 hover:text-blue-300">
            Log in
          </Link>
        </span>
      </div>
    </section>);

};

export default ForgotPassword;