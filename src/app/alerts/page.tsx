import { Footer, Navbar } from "../components";
import ConditionalHero from "../components/ConditionalHero";
import AlertsFinal from "../components/Alerts/AlertsFinal"; 

export default function AlertsPage() {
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
          title="Alerts"
          description="What's happening now in the market? You're missing it. Every alert you see here once shook the market in real time."
          subtitle=""
          additionalSubline="Will you be ready for the next wave?"
          buttonText="START 7 DAY FREE TRIAL"
          buttonHref="/"
          buttonColor="#FF9400"
          buttonIcon="/lock.png"
          heroImage="/second-herobanner-1.png"
          heroImageAlt="Bitcoin under glass with whale"
          backgroundColor="bg-background-secondary"
          textColor="text-white" />

        <AlertsFinal />
      </div>

      <Footer />
    </div>);

}