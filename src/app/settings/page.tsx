import { Footer, Navbar } from "../components";
import SettingsPage from "../components/settings/settings";
import ConditionalHero from "../components/ConditionalHero";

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
          title="Settings"
          description="Manage Your Settings"
          subtitle="Easily update your personal details, password, subscription, and notification preferences. "
          additionalSubline="With the STACKSATS default AI profile, you'll get the best balance between valuable alerts and notification frequency."
          buttonText="Start 7 day free trial"
          buttonHref="/"
          buttonColor="#FF9400"
          buttonIcon="/lock.png"
          heroImage="/whale-cal.png"
          heroImageAlt="Alerts Dashboard"
          backgroundColor="bg-background-secondary"
          textColor="text-white"
          highlightStacksats={true} />

        <SettingsPage />
      </div>
      <div className="relative">
        <Footer />
      </div>
    </div>);

}