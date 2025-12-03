import { Footer, Navbar } from "../components";
import Contact from "../components/Contact/Contact";
import SecondHeroBanner from "../components/SecondHeroBanner/SecondHeroBanner";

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


        <SecondHeroBanner
          title="Contact"
          description={`Need a signal? Just call the whale.

Got questions about alerts, data, or integrations?`}
          subtitle="STACKSATS is here to help, fast."
          additionalSubline={`• Powered by real-time data, AI & market insights
• From micro alerts to macro moves
• Plug & play API integrations

Hit us up. We'll get back before the market turns.`}
          buttonText="Start 7 day free trial"
          buttonHref="/"
          buttonColor="#FF9400"
          buttonIcon="/lock.png"
          heroImage="/whale-cal.png"
          heroImageAlt="Contact Us"
          backgroundColor="bg-background-secondary"
          textColor="text-white"
          highlightStacksats={true} />

      </div>
      <Contact />
      <div className="relative">
        <Footer />
      </div>
    </div>);

}