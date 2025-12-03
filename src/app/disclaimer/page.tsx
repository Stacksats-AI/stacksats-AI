import { Footer, Navbar } from "../components";
import Image from "next/image";
import Balancer from "react-wrap-balancer";

export default function AlertsPage() {
  return (
    <div className="relative z-0 flex min-h-[100svh] flex-col overflow-x-hidden font-sans">
      
      <div className="absolute top-0 right-0 left-0 -z-1 h-[100svh] w-full overflow-hidden">
        <div className="3xl:-top-[0%] 3xl:left-[0%] absolute -top-[10%] left-[0%] h-[120%] w-[100%] transform transition-opacity duration-500 ease-out">
          <Image
            src="/bg-white-1.svg"
            alt="StackSats abstract blue vector background SVG"
            fill
            className="w-full object-cover"
            loading="lazy"
            style={{ objectPosition: "center" }} />

        </div>

        <div className="3xl:top-0 3xl:left-[20%] 3xl:h-[120%] absolute top-[10%] right-0 h-full w-[100%] -rotate-5 transform transition-opacity duration-500 ease-out">
          <Image
            src="/bg-white-2.svg"
            alt="StackSats secondary abstract blue vector background SVG"
            fill
            className="w-full object-cover"
            loading="lazy"
            sizes="3900px"
            style={{ objectPosition: "center" }} />

        </div>
        <div
          className={
          "absolute top-[25%] left-[10%] h-full w-[100%] transform transition-opacity duration-500 ease-out"
          }>

          <Image
            src="/bg-white-3.svg"
            alt="StackSats tertiary abstract blue vector background SVG"
            fill
            className="w-full object-cover"
            loading="lazy"
            sizes="3900px"
            style={{ objectPosition: "center" }} />

        </div>
      </div>

      <Navbar
        isTransparent={{
          desktop: false,
          tablet: false,
          mobile: false
        }}
        backgroundColor={{
          desktop: undefined,
          tablet: "rgba(30, 41, 59, 0.9)",
          mobile: "rgba(0, 43, 78, 1)"
        }}
        zIndex={100} />

      <div className="relative z-50 flex h-full min-h-[100svh] w-full items-center justify-center py-4 sm:py-8 lg:py-16">
        <div className="container flex w-full items-center justify-center">
          <div className="max-w-7xl">
            <h1 className="mb-6 text-left text-2xl font-bold text-[#002B4E] sm:mb-8 sm:text-3xl lg:text-4xl">
              <Balancer>Disclaimer – StackSats.ai</Balancer>
            </h1>

            <div className="space-y-4 text-sm leading-relaxed text-gray-700 sm:space-y-6 sm:text-base">
              <p className="text-left text-xs text-gray-600 italic sm:text-sm">
                Last updated:{" "}
                {new Date().toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })}
              </p>

              <p className="text-left font-medium">
                By accessing or using StackSats.ai or any of its related
                services, you agree to this disclaimer. Please read it
                carefully.
              </p>

              <div className="mt-8 space-y-6 sm:space-y-8">
                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    1. No Financial Advice
                  </h2>
                  <p>
                    All information, alerts, analyses, dashboards, and content
                    on StackSats.ai are provided solely for educational and
                    informational purposes. StackSats.ai does not provide
                    financial, legal, tax, or investment advice and is not a
                    registered investment advisor.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    2. Market Risks
                  </h2>
                  <p>
                    Trading in financial markets—including crypto—carries
                    significant risk. You may lose part or all of your capital.
                    Past performance does not guarantee future results.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    3. Use of AI
                  </h2>
                  <p>
                    StackSats uses artificial intelligence and data-driven
                    models to generate insights. These outputs may contain
                    errors, be incomplete, or misinterpreted. Always do your own
                    research before taking action.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    4. No Guarantees
                  </h2>
                  <p>
                    StackSats.ai does not guarantee the accuracy, completeness,
                    or timeliness of alerts or analyses. Use of the platform is
                    entirely at your own risk.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    5. Technical Limitations
                  </h2>
                  <p>
                    While we aim to offer a stable and secure service,
                    StackSats.ai is not liable for technical disruptions,
                    delays, data loss, or platform downtime.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    6. External Data Sources
                  </h2>
                  <p>
                    StackSats integrates data from third-party APIs and data
                    providers. We do not guarantee the availability or
                    correctness of this external data and are not responsible
                    for errors originating from third-party sources.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    7. Legal Compliance
                  </h2>
                  <p>
                    Users are responsible for complying with their local laws
                    and regulations, including tax reporting obligations related
                    to financial transactions.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    8. Intellectual Property
                  </h2>
                  <p>
                    All intellectual property on StackSats.ai—including content,
                    branding, tools, and software—is owned by StackSats or its
                    licensors. Reuse without written permission is prohibited.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    9. Contact
                  </h2>
                  <p className="mb-3 leading-relaxed">Questions or concerns?</p>
                  <div className="">
                    <p className="flex items-center gap-2 text-sm sm:text-base">
                      <span>📧</span>
                      <a
                        href="mailto:info@stacksats.ai"
                        className="font-medium text-blue-600 hover:text-blue-800">

                        info@stacksats.ai
                      </a>
                    </p>
                    <p className="flex items-start gap-2 text-sm sm:text-base">
                      <span>📄</span>
                      <span>
                        Dutch Chamber of Commerce (KvK) Number: 91239745
                      </span>
                    </p>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>);

}