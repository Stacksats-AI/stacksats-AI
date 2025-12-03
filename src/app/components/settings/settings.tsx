"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

const SettingsPage = () => {
  const { isLoaded, isSignedIn, user } = useUser();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isUpdatingEmail, setIsUpdatingEmail] = useState(false);
  const [selectedInterval, setSelectedInterval] = useState("Default AI");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");


  useEffect(() => {
    if (!isLoaded) return;
    if (user?.emailAddresses?.[0]?.emailAddress && !email) {
      setEmail(user.emailAddresses[0].emailAddress);
    }
  }, [isLoaded, user, email]);

  useEffect(() => {
    if (!isLoaded) return;
    if (!isSignedIn) {
      router.replace("/Log-in");
    }
  }, [isLoaded, isSignedIn, router]);

  const handleEmailUpdate = async () => {
    if (!user) return;

    setError("");
    setSuccess("");
    setIsUpdatingEmail(true);

    try {

      await user.createEmailAddress({ email });
      setSuccess(
        "Verification email sent! Please check your inbox and verify your new email address. Your current email will remain active until you verify the new one."
      );
    } catch (err) {
      console.error("Error updating email:", err);


      const clerkError = err as {
        errors?: Array<{message: string;code?: string;}>;
      };
      const errorCode = clerkError.errors?.[0]?.code;
      const errorMessage = clerkError.errors?.[0]?.message;

      if (errorCode === "form_identifier_exists") {
        setError(
          "This email is already in use. Please try a different email address."
        );
      } else if (errorMessage?.includes("invalid")) {
        setError("Invalid email format. Please enter a valid email address.");
      } else {
        setError(errorMessage || "Failed to update email. Please try again.");
      }
    } finally {
      setIsUpdatingEmail(false);
    }
  };

  const handleIntervalSelect = (interval: string) => {
    setSelectedInterval(interval);

    setSuccess(`Notification interval set to: ${interval}`);
  };


  if (!isLoaded || !isSignedIn || !user) {
    return (
      <section className="relative flex h-full min-h-[50vh] flex-col items-center justify-center bg-white">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent text-[#FF9400]" />
          <p className="mt-4 text-gray-600">Loading settings...</p>
        </div>
      </section>);

  }

  return (
    <section className="pwa-no-anim relative flex h-full flex-col max-lg:pt-10 sm:justify-center lg:h-full lg:justify-start lg:pt-40">
      <div></div>
      <div
        className="pwa-hidden absolute inset-0 z-0 h-full w-full"
        aria-hidden>

        <div
          className="3xl:-top-[0%] 3xl:scale-150 3xl:left-[25%] absolute top-[20%] left-[25%] z-30 h-full w-full scale-110 rotate-22 transform bg-center bg-no-repeat transition-opacity duration-500 ease-out lg:scale-140"
          style={{
            backgroundImage: "url('/ft-background-1.svg')",
            backgroundSize: "contain"
          }} />


        <div
          className="3xl:top-0 3xl:-left-[10%] 3xl:scale-200 3xl:-rotate-15 absolute top-[0%] left-0 h-full w-full scale-120 -rotate-12 transform bg-center bg-no-repeat transition-opacity duration-500 ease-out lg:scale-150"
          style={{
            backgroundImage: "url('/ft-background-2.svg')",
            backgroundSize: "cover"
          }} />

        <div
          className="3xl:scale-180 absolute -top-[0%] -left-[25%] h-full w-full scale-120 rotate-20 transform bg-center bg-no-repeat transition-opacity duration-500 ease-out lg:scale-150"
          style={{
            backgroundImage: "url('/ft-background-3.svg')",
            backgroundSize: "cover"
          }} />

      </div>
      <div className="relative container mx-auto flex h-full w-full flex-col items-start justify-center overflow-hidden overflow-x-hidden !px-6 pb-64 sm:pb-124 lg:!px-60">
        <h3 className="mb-4 text-2xl font-semibold text-black max-lg:hidden sm:text-3xl lg:text-4xl">
          Settings
        </h3>

        {error &&
        <div className="mb-4 w-full rounded border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-500 lg:max-w-[60%]">
            {error}
          </div>
        }

        {success &&
        <div className="mb-4 w-full rounded border border-green-500/20 bg-green-500/10 px-3 py-2 text-sm text-green-500 lg:max-w-[60%]">
            {success}
          </div>
        }

        <div className="flex w-full flex-col gap-8 pt-8 lg:max-w-[60%]">
          <div className="flex flex-col gap-2">
            <span className="text-xl font-semibold text-black">
              Email address
            </span>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isUpdatingEmail}
                placeholder="Enter your email address"
                className="text-background-secondary flex-1 rounded-lg bg-[#D1D4D5] p-4 font-semibold shadow-[inset_0_-8px_4px_rgba(255,255,255,0.8)] focus:outline-none disabled:opacity-50" />

              {email !== user.emailAddresses[0]?.emailAddress &&
              <button
                onClick={handleEmailUpdate}
                disabled={isUpdatingEmail}
                className="rounded-lg bg-[#FF9400] px-4 py-2 font-semibold text-white hover:bg-[#E6850A] disabled:opacity-50">

                  {isUpdatingEmail ? "Updating..." : "Update"}
                </button>
              }
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between">
              <span className="text-xl font-semibold text-black">Password</span>
              <Link
                href="/forgot-password"
                className="cursor-pointer text-sm font-light text-[#002B4E] italic hover:text-[#00478F]">

                Reset password
              </Link>
            </div>
            <input
              type="password"
              value="••••••••"
              disabled
              className="text-background-secondary rounded-lg bg-[#D1D4D5] p-4 font-semibold shadow-[inset_0_-8px_4px_rgba(255,255,255,0.8)] focus:outline-none" />

            <p className="text-xs text-gray-600 italic">
              Click &quot;Reset password&quot; to receive a verification code
              via email
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xl font-semibold text-black">
              Customer ID
            </span>
            <input
              type="text"
              value={user.id}
              disabled
              placeholder="Customer ID"
              className="text-background-secondary rounded-lg bg-[#D1D4D5] p-4 font-semibold shadow-[inset_0_-8px_4px_rgba(255,255,255,0.8)] focus:outline-none" />

          </div>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between">
              <span className="text-xl font-semibold text-black">
                Subscription
              </span>
              <Link
                href="/pricing"
                className="cursor-pointer text-sm font-bold text-[#00478F] hover:text-[#089FF2]">

                Change
              </Link>
            </div>
            <input
              type="text"
              value="Free Trial"
              disabled
              className="text-background-secondary rounded-lg bg-[#D1D4D5] p-4 font-semibold shadow-[inset_0_-8px_4px_rgba(255,255,255,0.8)] focus:outline-none" />

          </div>
        </div>
        <div className="flex w-full flex-col gap-6 pt-16 font-semibold text-black">
          <span className="text-xl lg:text-2xl">Notification interval </span>

          <div className="relative flex flex-col items-center gap-2 sm:gap-4 lg:flex-row lg:gap-8">
            <div className="flex w-full justify-center lg:w-fit">
              <button
                onClick={() => handleIntervalSelect("Default AI")}
                aria-pressed={selectedInterval === "Default AI"}
                className={`group relative inline-block w-full overflow-hidden rounded-3xl !border-2 px-6 py-2 text-center text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transform-none motion-reduce:transition-none sm:px-10 sm:py-2.5 sm:text-base md:w-fit md:px-12 md:text-lg lg:px-24 ${
                selectedInterval === "Default AI" ?
                "!border-[#089FF2] bg-[#FF9400] text-white shadow-[0_6px_18px_-2px_rgba(255,148,0,0.5)]" :
                "border-gray-300 bg-white text-black hover:border-[#089FF2]"} before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.35),transparent_70%)] before:opacity-0 before:transition-opacity before:duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-6px_rgba(0,0,0,0.25)] hover:before:opacity-100 focus-visible:ring-4 focus-visible:ring-[#089FF2]/40 focus-visible:outline-none active:translate-y-0 active:scale-[0.97]`
                }>

                Default AI
              </button>
              <span className="absolute -top-14 mt-10 flex h-6 w-fit items-center justify-center rounded-full bg-[#089FF2] px-3 text-xs font-bold text-white">
                Recommended
              </span>
            </div>
            <div className="flex gap-2 sm:gap-4 lg:gap-8">
              {["15M", "1H", "4H", "1D", "1W", "Always"].map((interval) =>
              <button
                key={interval}
                onClick={() => handleIntervalSelect(interval)}
                aria-pressed={selectedInterval === interval}
                className={`relative mb-2 w-fit rounded-lg px-3 py-2 text-sm font-semibold shadow-[0_3px_10px_-2px_rgba(0,0,0,0.08)] transition-all duration-200 ease-out will-change-transform hover:-translate-y-0.5 hover:shadow-[0_6px_16px_-4px_rgba(0,0,0,0.15)] focus-visible:ring-2 focus-visible:ring-[#089FF2]/40 focus-visible:outline-none active:scale-95 motion-reduce:transform-none motion-reduce:transition-none ${
                selectedInterval === interval ?
                "bg-[#FF9400] text-white" :
                "bg-white text-black hover:bg-gray-100"} `
                }>

                  {interval}
                </button>
              )}
            </div>
          </div>
          <div className="relative flex w-full flex-col rounded-md border-1 border-[#D4D4D4] bg-white/40 px-6 py-4">
            <span className="text-background-secondary text-sm font-semibold sm:text-lg">
              Please be aware{" "}
            </span>
            <span className="text-background-secondary text-sm font-light italic sm:text-base">
              Lower timeframes generate many alerts and more noise. We recommend
              using the{" "}
              <span className="font-semibold not-italic">
                StackSats Default AI
              </span>{" "}
              profile for the best balance between value and frequency.
            </span>
            <div>
              <Image
                src="/warning.png"
                alt="Warning icon"
                width={30}
                height={30}
                className="absolute -top-2 -right-2 max-sm:h-6 max-sm:w-6" />

            </div>
          </div>
        </div>
        <div>
          <Image
            src="/settings-whale.png"
            alt="Settings whale illustration"
            width={600}
            height={600}
            className="pwa-hidden absolute bottom-10 left-0 h-64 w-64 lg:bottom-5 lg:-left-5 lg:h-[450px] lg:w-fit" />

          <Image
            src="/bubbles.png"
            alt="Bubbles illustration"
            width={50}
            height={50}
            className="pwa-hidden absolute bottom-50 left-40 h-10 w-10 lg:bottom-80 lg:left-90 lg:h-20 lg:w-20" />

          <Image
            src="/settings-cloud.png"
            alt="Cloud illustration"
            width={250}
            height={250}
            className="pwa-hidden absolute right-16 bottom-50 h-10 w-[130px] lg:bottom-65 lg:left-110 lg:h-[80px] lg:w-[260px]" />

          <span className="pwa-hidden absolute right-19 bottom-74 text-xs font-semibold text-black md:text-base lg:left-120 lg:text-lg">
            Fintastic Settings!
          </span>
          <Image
            src="/setting-whale-2.png"
            alt="Second whale illustration"
            width={600}
            height={600}
            loading="lazy"
            quality={50}
            className="pwa-hidden absolute -right-10 bottom-0 max-lg:hidden max-sm:h-6 max-sm:w-6" />

          <Image
            src="/bubbles-1.png"
            alt="More bubbles illustration"
            width={100}
            height={100}
            className="pwa-hidden absolute right-10 bottom-50 max-lg:hidden max-sm:h-6 max-sm:w-6" />

        </div>
      </div>
    </section>);

};

export default SettingsPage;