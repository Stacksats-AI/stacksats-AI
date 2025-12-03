import type { Metadata, Viewport } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";
import { LoadingProvider } from "./components/LoadingProvider";
import PWADebugGate from "./components/PWAGuards/PWADebugGate";
import { clerkAppearance } from "@/lib/clerkConfig";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "StackSats - AI‑Driven Crypto Alerts & Market Insights",
  description:
    "Get smarter crypto investments with StackSats' AI-powered alerts and real-time market insights. Track Bitcoin, Ethereum, and top cryptocurrencies with intelligent notifications and data-driven analysis.",
  generator: "Next.js",
  applicationName: "StackSats",
  referrer: "origin-when-cross-origin",
  keywords: [
    "crypto",
    "bitcoin",
    "ethereum",
    "alerts",
    "trading",
    "AI",
    "market insights",
  ],

  authors: [{ name: "StackSats Team" }],
  creator: "StackSats",
  publisher: "StackSats",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "StackSats - AI‑Driven Crypto Alerts & Market Insights",
    description:
      "Get smarter crypto investments with StackSats' AI-powered alerts and real-time market insights.",
    siteName: "StackSats",
    images: [
      {
        url: "/favicon.png",
        width: 512,
        height: 512,
        alt: "StackSats Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "StackSats - AI‑Driven Crypto Alerts & Market Insights",
    description:
      "Get smarter crypto investments with StackSats' AI-powered alerts and real-time market insights.",
    images: ["/favicon.png"],
  },
  category: "finance",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#002b4e" },
    { media: "(prefers-color-scheme: dark)", color: "#002b4e" },
  ],

  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider
      appearance={clerkAppearance}
      publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
    >
      <html lang="en" className="bg-background-secondary">
        <head>
          <link rel="preconnect" href="https://clerk.com" />
          <link rel="preconnect" href="https://api.clerk.com" />

          <link
            rel="preconnect"
            href="https://fonts.googleapis.com"
            crossOrigin="anonymous"
          />

          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
          />
          {/* Preload hero background and primary LCP image for faster rendering */}
          <link
            rel="preload"
            as="image"
            href="/background-2.png"
            fetchPriority="high"
            type="image/png"
          />
          <link
            rel="preload"
            as="image"
            href="/pop-up-mobile.png"
            fetchPriority="high"
            type="image/png"
          />
          {/* Defer telemetry/analytics network noise until idle to protect initial paint */}
          <script
            dangerouslySetInnerHTML={{
              __html: `(()=>{const idle=(fn)=>{if(window.requestIdleCallback){requestIdleCallback(fn,{timeout:1200});}else{setTimeout(fn,1200);}};const deferPaths=['/v1/event','/telemetry'];if(!('fetch'in window))return;const originalFetch=window.fetch;let released=false;window.fetch=function(input,init){try{const url=typeof input==='string'?input:(input&&input.url)||'';if(!released && deferPaths.some(p=>url.includes(p))){return new Promise((res,rej)=>{idle(()=>{released=true;originalFetch(input,init).then(res).catch(rej);});});}}catch(e){}return originalFetch(input,init);};})();`,
            }}
          />
        </head>
        <body
          className={`${geistMono.variable} ${poppins.variable} antialiased`}
        >
          <ErrorBoundary>
            <LoadingProvider>
              <PWADebugGate />
              {children}
            </LoadingProvider>
          </ErrorBoundary>
        </body>
      </html>
    </ClerkProvider>
  );
}
