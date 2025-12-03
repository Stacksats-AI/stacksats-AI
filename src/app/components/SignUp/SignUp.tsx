"use client";

import React, { useState, useEffect } from "react";
import SmartImage from "../SmartImage/SmartImage";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import Link from "next/link";
import { useSignUp, useUser, useClerk } from "@clerk/nextjs";
import { mapClerkError } from "@/lib/authErrors";
import useOnlineStatus from "@/lib/useOnlineStatus";
import { useRouter } from "next/navigation";

const SignUp = () => {
  const { isLoaded, signUp, setActive } = useSignUp();
  const { isSignedIn } = useUser();
  const { signOut } = useClerk();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [error, setError] = useState("");
  const [errorType, setErrorType] = useState<
    "" | "email" | "password" | "rate" | "general"
  >("");
  const [lastErrorCode, setLastErrorCode] = useState<string | undefined>(
    undefined
  );
  const [isLoading, setIsLoading] = useState(false);
  const [verificationPending, setVerificationPending] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState<
    "idle" | "verifying" | "success" | "error"
  >("idle");
  const [code, setCode] = useState("");
  const [resendCooldown, setResendCooldown] = useState<number>(0);
  const [resendStatus, setResendStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const online = useOnlineStatus();

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const interval = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [resendCooldown]);

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      setError(
        "You're already signed in. Please sign out first to create a new account."
      );
    }
  }, [isLoaded, isSignedIn]);

  const handleSignOut = async () => {
    try {
      await signOut();
      setError("");

      router.replace("/sign-up");
    } catch (err) {
      console.error("Error signing out:", err);
      setError("Failed to sign out. Please try again.");
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const clearError = () => {
    if (error) {
      setError("");
      setErrorType("");
      setLastErrorCode(undefined);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isLoaded) return;

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!password.trim()) {
      setError("Please enter a password.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (!termsAccepted) {
      setError("Please accept the Terms of Service to continue.");
      return;
    }

    setError("");
    setVerificationStatus("verifying");
    setIsLoading(true);

    try {
      await signUp.create({
        emailAddress: email,
        password,
      });

      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });

      setVerificationPending(true);
    } catch (err) {
      console.error("Error during sign up:", err);
      const clerkError = err as {
        errors?: Array<{
          message: string;
          code?: string;
          longMessage?: string;
        }>;
      };
      const errorCode = clerkError.errors?.[0]?.code;
      const fallbackMessage = clerkError.errors?.[0]?.message;
      const mapped = mapClerkError(errorCode, fallbackMessage);
      setError(mapped.message);
      setErrorType(mapped.type);
      setLastErrorCode(errorCode);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerification = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isLoaded) return;

    setError("");
    setIsLoading(true);

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      });

      if (signUpAttempt.status === "complete") {
        setVerificationStatus("success");

        setTimeout(async () => {
          try {
            const response = await fetch("/api/send-welcome-email", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email }),
            });
            const result = await response.json();
            if (!result.success) {
              console.error("Welcome email failed:", result.error);
            }
          } catch (error) {
            console.error("Welcome email error:", error);
          }
          await setActive({ session: signUpAttempt.createdSessionId });
          router.replace("/alerts");
        }, 800);
      } else {
        console.error("Verification incomplete:", signUpAttempt);
        setVerificationStatus("error");
        setError("Verification incomplete. Please try again.");
      }
    } catch (err) {
      console.error("Error during verification:", err);
      const clerkError = err as {
        errors?: Array<{ message: string; code?: string }>;
      };
      setVerificationStatus("error");
      const errorCode = clerkError.errors?.[0]?.code;
      const fallbackMessage = clerkError.errors?.[0]?.message;
      const mapped = mapClerkError(errorCode, fallbackMessage);
      setError(mapped.message);
      setErrorType(mapped.type);
      setLastErrorCode(errorCode);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!isLoaded || resendCooldown > 0) return;
    setResendStatus("sending");
    setError("");
    try {
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setResendStatus("sent");
      setResendCooldown(30);
    } catch (err) {
      console.error("Error resending verification code:", err);
      const clerkError = err as {
        errors?: Array<{ message: string; code?: string }>;
      };
      const errorCode = clerkError.errors?.[0]?.code;
      const fallbackMessage = clerkError.errors?.[0]?.message;
      const mapped = mapClerkError(errorCode, fallbackMessage);
      setError(mapped.message);
      setErrorType(mapped.type);
      setLastErrorCode(errorCode);
      setResendStatus("error");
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
            className="relative z-10 inline-block h-14 w-14 align-middle md:h-12 md:w-12 lg:h-20 lg:w-20"
          />
        </div>

        {!verificationPending ? (
          <form
            onSubmit={handleSubmit}
            className="flex w-full flex-col items-start justify-center space-y-2 text-center"
          >
            {isSignedIn && (
              <div className="w-full rounded border border-yellow-500/20 bg-yellow-500/10 px-3 py-2 text-sm text-yellow-400">
                <p className="font-semibold">Already signed in</p>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="mt-2 w-full rounded bg-red-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-600"
                >
                  Sign Out Current Account
                </button>
              </div>
            )}

            <span className="text-secondary font-bold">Email Address</span>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearError();
              }}
              required
              disabled={isLoading || isSignedIn}
              aria-label="Email address"
              aria-invalid={
                errorType === "email" &&
                lastErrorCode === "form_identifier_exists"
              }
              aria-describedby={
                errorType === "email" &&
                lastErrorCode === "form_identifier_exists"
                  ? "email-error"
                  : undefined
              }
              className="text-background-secondary w-full rounded border border-gray-300 bg-[#E0E0E0] px-3 py-2 focus:border-blue-500 focus:outline-none disabled:opacity-50"
            />

            {errorType === "email" &&
              lastErrorCode === "form_identifier_exists" && (
                <div
                  id="email-error"
                  className="w-full rounded border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs"
                  role="alert"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-red-500">{error}</span>
                    <Link
                      href="/Log-in"
                      className="text-blue-400 underline hover:text-blue-300"
                    >
                      Go to Login
                    </Link>
                  </div>
                </div>
              )}

            <div className="flex w-full items-center justify-between pt-4">
              <span className="text-secondary font-bold">Password</span>
              <span className="text-xs text-gray-400">Min. 8 characters</span>
            </div>

            <div className="relative w-full">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearError();
                }}
                required
                minLength={8}
                disabled={isLoading || isSignedIn}
                aria-label="Password"
                aria-invalid={!!(error && errorType === "general")}
                aria-describedby={
                  error && errorType === "general"
                    ? "password-error"
                    : undefined
                }
                className="text-background-secondary w-full rounded border border-gray-300 bg-[#E0E0E0] px-3 py-2 pr-10 focus:border-blue-500 focus:outline-none disabled:opacity-50"
              />

              <button
                type="button"
                onClick={togglePasswordVisibility}
                disabled={isLoading || isSignedIn}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-800 hover:text-black focus:outline-none disabled:opacity-50"
              >
                {showPassword ? (
                  <AiFillEyeInvisible size={20} />
                ) : (
                  <AiFillEye size={20} />
                )}
              </button>
            </div>

            {error && errorType !== "email" && (
              <div
                id="password-error"
                className="w-full rounded border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-500"
                role="alert"
              >
                {error}
              </div>
            )}

            <div className="flex items-center space-x-3 pt-4">
              <div
                className={`focus:ring-secondary flex h-5 w-5 transform cursor-pointer items-center justify-center rounded border-2 transition-all duration-200 ease-in-out hover:scale-105 focus:ring-2 focus:ring-offset-1 focus:outline-none ${
                  termsAccepted
                    ? "border-secondary bg-secondary shadow-secondary/25 shadow-lg"
                    : "hover:border-secondary/60 border-gray-300 bg-white hover:shadow-sm"
                }`}
                onClick={() => setTermsAccepted(!termsAccepted)}
                role="checkbox"
                aria-checked={termsAccepted}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setTermsAccepted(!termsAccepted);
                  }
                }}
              >
                {termsAccepted && (
                  <svg
                    className="animate-in fade-in h-3 w-3 text-white duration-150"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
              <label
                htmlFor="terms"
                className="cursor-pointer text-[10px] font-semibold text-white sm:text-xs"
                onClick={() => setTermsAccepted(!termsAccepted)}
              >
                I have read and accept the{" "}
                <Link
                  href="/terms-of-service"
                  className="cursor-pointer text-blue-400 underline hover:text-blue-300"
                  onClick={(e) => e.stopPropagation()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Terms of Service
                </Link>
              </label>
            </div>

            <div id="clerk-captcha" className="flex w-full justify-center" />
            {error && error.toLowerCase().includes("captcha") && (
              <div
                className="mt-2 w-full text-center text-xs font-semibold text-red-500"
                aria-live="assertive"
              >
                Error loading CAPTCHA. On iOS PWA, CAPTCHA may not load
                reliably.
                <br />
                Please open this page in Safari or try again.
                {typeof window !== "undefined" && (
                  <>
                    {" "}
                    <Link
                      href="/sign-up"
                      target="_blank"
                      className="text-blue-400 underline hover:text-blue-300"
                    >
                      Open in browser
                    </Link>
                  </>
                )}
              </div>
            )}

            <div className="flex w-full flex-col items-center justify-center pt-24">
              <button
                type="submit"
                disabled={
                  isLoading ||
                  !isLoaded ||
                  !termsAccepted ||
                  isSignedIn ||
                  !online
                }
                className="mx-auto w-fit transform cursor-pointer rounded-3xl bg-[#FF9400] px-6 py-2 text-base font-semibold text-white transition-all duration-300 ease-in-out hover:scale-[1.02] hover:bg-[#E6850A] hover:shadow-lg hover:shadow-[#FF9400]/30 focus:ring-4 focus:ring-[#FF9400]/50 focus:outline-none active:scale-[0.98] active:duration-75 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:opacity-60 disabled:hover:scale-100 disabled:hover:shadow-none"
              >
                {!isLoaded
                  ? "Loading..."
                  : isLoading
                    ? "Creating account..."
                    : !online
                      ? "Offline"
                      : "Register"}
              </button>
              {!online && (
                <p
                  className="mt-3 text-[10px] font-semibold text-yellow-400"
                  aria-live="polite"
                >
                  You are offline. Reconnect to continue.
                </p>
              )}
              <div className="w-full pt-6 text-center text-wrap">
                <span className="block text-[10px] leading-relaxed font-semibold text-white">
                  This site is protected by reCAPTCHA and the Google <br />
                  <Link
                    href="/privacy-policy"
                    className="cursor-pointer text-blue-400 underline hover:text-blue-300"
                  >
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/terms-of-service"
                    className="cursor-pointer text-blue-400 underline hover:text-blue-300"
                  >
                    Terms of Service
                  </Link>{" "}
                  apply.
                </span>
              </div>
            </div>
          </form>
        ) : (
          <form
            onSubmit={handleVerification}
            className="flex w-full flex-col items-start justify-center space-y-4 text-center"
          >
            <div className="w-full text-center">
              <h2 className="mb-2 text-xl font-bold text-white">
                Verify your email
              </h2>
              <p className="mb-4 text-sm text-gray-300">
                We sent a verification code to <strong>{email}</strong>
              </p>
              <p
                className="mx-auto max-w-[420px] text-xs font-medium text-gray-400"
                aria-live="polite"
              >
                Not seeing the email yet? It can take a minute. Please also
                check your spam or junk folder and mark the message as &quot;Not
                spam&quot; to ensure future delivery.
              </p>
            </div>

            {verificationStatus === "success" && (
              <div
                className="w-full rounded border border-green-500/20 bg-green-500/10 px-3 py-2 text-sm font-medium text-green-500"
                aria-live="polite"
              >
                Email verified successfully. Redirecting...
              </div>
            )}
            {verificationStatus === "error" && error && (
              <div
                className="w-full rounded border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-500"
                role="alert"
                aria-live="assertive"
              >
                {error}
              </div>
            )}

            <span className="text-secondary font-bold">Verification Code</span>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
              placeholder="Enter 6-digit code"
              maxLength={6}
              disabled={isLoading}
              className="text-background-secondary w-full rounded border border-gray-300 bg-[#E0E0E0] px-3 py-2 focus:border-blue-500 focus:outline-none disabled:opacity-50"
            />

            <div className="flex w-full flex-col items-center justify-center space-y-3 pt-12">
              <button
                type="submit"
                disabled={
                  isLoading || !isLoaded || code.length !== 6 || !online
                }
                className="w-fit transform cursor-pointer rounded-3xl bg-[#FF9400] px-6 py-2 text-base font-semibold text-white transition-all duration-300 ease-in-out hover:scale-[1.02] hover:bg-[#E6850A] hover:shadow-lg hover:shadow-[#FF9400]/30 focus:ring-4 focus:ring-[#FF9400]/50 focus:outline-none active:scale-[0.98] active:duration-75 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:opacity-60 disabled:hover:scale-100 disabled:hover:shadow-none"
              >
                {!isLoaded
                  ? "Loading..."
                  : isLoading
                    ? "Verifying..."
                    : verificationStatus === "success"
                      ? "Verified"
                      : !online
                        ? "Offline"
                        : "Verify Email"}
              </button>

              <button
                type="button"
                onClick={handleResendCode}
                disabled={
                  isLoading ||
                  resendCooldown > 0 ||
                  resendStatus === "sending" ||
                  !online
                }
                className="text-xs font-semibold text-blue-400 underline hover:text-blue-300 disabled:opacity-50"
                aria-live="polite"
              >
                {resendStatus === "sending"
                  ? "Sending code..."
                  : resendCooldown > 0
                    ? `Resend available in ${resendCooldown}s`
                    : !online
                      ? "Offline"
                      : "Resend code"}
              </button>
              {resendStatus === "sent" && (
                <span className="text-xs text-green-500" aria-live="polite">
                  Code resent. Check your inbox.
                </span>
              )}
              {resendStatus === "error" && error && (
                <span className="text-xs text-red-500" aria-live="assertive">
                  {error}
                </span>
              )}
              {!online && (
                <span className="text-xs text-yellow-400" aria-live="polite">
                  Offline. Reconnect to resend or verify.
                </span>
              )}

              <button
                type="button"
                onClick={() => {
                  setVerificationPending(false);
                  setCode("");
                  setError("");
                  setResendStatus("idle");
                  setResendCooldown(0);
                }}
                disabled={isLoading}
                className="text-sm text-blue-400 underline hover:text-blue-300 disabled:opacity-50"
              >
                Back to sign up
              </button>
            </div>
          </form>
        )}

        <div className="absolute top-6 right-6">
          <Link href="/">
            <SmartImage
              src="/close.svg"
              alt="Close"
              width={20}
              height={20}
              loadingStrategy="important"
              imageType="logo"
              className="relative z-10 inline-block h-6 w-6 align-middle"
            />
          </Link>
        </div>
      </div>

      <div className="pt-6 text-center text-wrap">
        <span className="font-semibold text-black">
          Already have an account?{" "}
          <Link href="/Log-in" className="text-blue-400 hover:text-blue-300">
            Log in
          </Link>
        </span>
      </div>
    </section>
  );
};

export default SignUp;
