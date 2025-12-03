import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";


export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  let user;

  try {
    user = await currentUser();
  } catch (error) {
    console.error("Error fetching user:", error);
    redirect("/Log-in");
  }

  if (!user) {
    redirect("/Log-in");
  }

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center p-6 sm:p-10">
      <div className="w-full max-w-7xl space-y-8">
        
        <div className="text-center">
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-[#002b4e] sm:text-4xl">
            Welcome to StackSats Dashboard!
          </h1>
          <p className="mb-1 text-base text-[#0a2a46]/80 sm:text-lg">
            Hello, {user.emailAddresses[0]?.emailAddress}
          </p>
          <p className="text-[#0a2a46]/60">
            You&apos;ve successfully signed in.
          </p>
        </div>

        
        <div className="rounded-2xl border border-white/10 bg-[#002b4e]/95 p-6 shadow-xl ring-1 ring-black/5 backdrop-blur sm:p-8">
          <h2 className="wm-horizontal mb-6 text-center text-xl font-semibold text-white sm:text-2xl">
            Your Account
          </h2>

          <div className="grid grid-cols-1 gap-4 text-sm text-white/90 sm:grid-cols-2 sm:text-base">
            <div className="space-y-1">
              <p className="text-white/60">Email</p>
              <p className="font-medium break-words text-white">
                {user.emailAddresses[0]?.emailAddress}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-white/60">User ID</p>
              <p className="font-medium break-words text-white">{user.id}</p>
            </div>

            <div className="space-y-1">
              <p className="text-white/60">Created</p>
              <p className="font-medium text-white">
                {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        
        <div className="flex justify-center">
          <Link
            href="/"
            className="cursor-pointer rounded-full bg-[#FF9400] px-7 py-3 text-base font-semibold text-white shadow-md transition-transform duration-200 hover:scale-[1.02] hover:bg-[#e6850a] focus:ring-4 focus:ring-[#ff9400]/40 focus:outline-none active:scale-[0.98]">

            Go to Home
          </Link>
        </div>
      </div>
    </section>);

}