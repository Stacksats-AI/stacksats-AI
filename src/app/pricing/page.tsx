import { Footer, Navbar } from "../components";
import Pricing from "../components/Pricing/pricing";
import ConditionalHero from "../components/ConditionalHero";
import Image from "next/image";

export default function PricingPage() {
  return (
    <div className="relative flex min-h-[100svh] flex-col font-sans">
      <div className="overflow-hidden">
        <Navbar
          isTransparent={{
            desktop: true,
            tablet: false,
            mobile: false
          }}
          backgroundColor={{
            desktop: undefined,
            tablet: "rgba(30, 41, 59, 0.9)",
            mobile: "rgba(0, 43, 78, 1)"
          }}
          zIndex={100} />

        <ConditionalHero
          title="Pricing"
          description="Pick your case. Build your edge."
          subtitle="BASIC or PRO? You're covered with STACKSATS."
          additionalSubline="Live alerts. Let the stacking begin."
          buttonText="Start 7 day free trial"
          buttonHref="/"
          buttonColor="#FF9400"
          buttonIcon="/lock.png"
          heroImage="/pricing-herobanner.png"
          heroImageAlt="Alerts Dashboard"
          backgroundColor="bg-background-secondary"
          textColor="text-white"
          highlightStacksats={true} />

        <Pricing />
      </div>
      
      <div className="absolute right-8 bottom-91 z-[150] max-lg:hidden">
        <Image
          src="/price-treasure.png"
          alt="treasure chest"
          width={220}
          height={220}
          loading="lazy"
          quality={70}
          className="relative" />

      </div>
      <div className="relative">
        <Footer />
      </div>
    </div>);

}