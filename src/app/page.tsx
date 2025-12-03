import { Footer, Navbar, HeroBanner } from "./components";
import dynamic from "next/dynamic";
import InitialPWARedirect from "./components/InitialPWARedirect/InitialPWARedirect";

const FeatureSection = dynamic(
  () => import("./components/FeaturesSection/FeatureSection")
);
const WaveAlert = dynamic(() => import("./components/WaveAlert/WaveAlert"));

export default function Home() {
  return (
    <div className="bg-background-secondary relative flex min-h-[100svh] flex-col font-sans">
      <InitialPWARedirect />
      <Navbar
        isTransparent={{ desktop: true, tablet: true, mobile: true }}
        backgroundColor={{
          desktop: undefined,
          tablet: undefined,
          mobile: undefined,
        }}
        zIndex={100}
      />
      <div className="relative flex-1">
        <HeroBanner />
      </div>
      <FeatureSection />
      <WaveAlert />
      <Footer />
    </div>
  );
}
