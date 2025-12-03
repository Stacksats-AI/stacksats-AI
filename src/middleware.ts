import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isPublicRoute = createRouteMatcher([
"/",
"/Log-in(.*)",
"/sign-up(.*)",
"/forgot-password(.*)",
"/api/webhooks(.*)",
"/api/send-welcome-email(.*)",
"/api/test-email(.*)",
"/api/reset-password(.*)",
"/api/send-reset-email(.*)",
"/api/send-reset-password(.*)",
"/pricing(.*)",
"/contact(.*)",
"/terms-of-service(.*)",
"/privacy-policy(.*)",
"/cookie-policy(.*)",
"/disclaimer(.*)",
"/alerts(.*)",
"/debug(.*)"]
);

export default clerkMiddleware(async (auth, req) => {
  if (!isPublicRoute(req)) await auth.protect();
  const res = NextResponse.next();


  res.headers.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload"
  );
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set(
    "Permissions-Policy",
    "geolocation=(), microphone=(), camera=()"
  );


  const clerkWildcard = "https://*.clerk.accounts.dev";
  const isDev = process.env.NODE_ENV === "development";



  const scriptSrc = isDev ?
  `'self' 'unsafe-inline' 'unsafe-eval' https://cdn.clerk.com ${clerkWildcard}` :
  `'self' 'unsafe-inline' 'unsafe-eval' https://cdn.clerk.com ${clerkWildcard}`;

  const csp = [
  "default-src 'self'",
  `script-src ${scriptSrc}`,

  `worker-src 'self' blob: https://cdn.clerk.com ${clerkWildcard}`,

  `child-src 'self' blob: https://cdn.clerk.com ${clerkWildcard}`,
  `connect-src 'self' https://api.clerk.com https://cdn.clerk.com ${clerkWildcard} https://vitals.vercel-insights.com wss://*.clerk.accounts.dev https://*.vercel.live`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  `frame-src ${clerkWildcard} https://clerk.com`,
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'"].
  join("; ");
  res.headers.set("Content-Security-Policy", csp);

  return res;
});

export const config = {
  matcher: [

  "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",

  "/(api|trpc)(.*)"]

};