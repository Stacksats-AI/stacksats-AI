import { Footer, Navbar } from "../components";
import Image from "next/image";
import Balancer from "react-wrap-balancer";

export default function AlertsPage() {
  return (
    <div className="relative z-0 flex min-h-[100svh] flex-col overflow-x-hidden font-sans">
      
      <div className="absolute top-0 right-0 left-0 -z-1 h-[100svh] w-full">
        <div className="3xl:-top-[0%] 3xl:left-[0%] absolute -top-[10%] left-[0%] h-[120%] w-[120%] transform transition-opacity duration-500 ease-out">
          <Image
            src="/bg-white-1.svg"
            alt="StackSats abstract blue vector background SVG"
            fill
            className="w-full object-cover"
            loading="lazy"
            style={{ objectPosition: "center" }} />

        </div>

        <div className="3xl:top-0 3xl:left-[20%] 3xl:h-[120%] absolute top-[10%] -right-[20%] h-full w-full -rotate-5 transform transition-opacity duration-500 ease-out">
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
          "absolute top-[25%] left-[10%] h-full w-full transform transition-opacity duration-500 ease-out"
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

      <div className="relative z-50 flex min-h-[100svh] items-center justify-center py-4 sm:py-8 lg:py-16">
        <div className="container flex w-full items-center justify-center">
          <div className="max-w-7xl">
            <h1 className="mb-6 text-left text-2xl font-bold text-[#002B4E] sm:mb-8 sm:text-3xl lg:text-4xl">
              <Balancer>Terms of Service – StackSats.ai</Balancer>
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
                By using StackSats.ai, you agree to the following terms of
                service.
              </p>

              <div className="mt-8 space-y-6 sm:space-y-8">
                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    1. Definitions
                  </h2>
                  <p>
                    <strong>StackSats:</strong> The service provider based in
                    the Netherlands.
                    <br />
                    <strong>User:</strong> Any individual or entity using the
                    platform.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    2. Services
                  </h2>
                  <p>
                    StackSats offers tools for analyzing financial data, issuing
                    alerts, and providing insights. We do not provide financial
                    advice.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    3. Accounts
                  </h2>
                  <p>
                    Users are responsible for maintaining the confidentiality of
                    their login credentials. Accounts are personal and
                    non-transferable.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    4. Subscriptions and Payments
                  </h2>
                  <ul className="ml-4 list-disc space-y-1">
                    <li>Paid subscriptions are billed in advance.</li>
                    <li>Users may cancel at any time.</li>
                    <li>No refunds are provided for early termination.</li>
                  </ul>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    5. Liability
                  </h2>
                  <ul className="ml-4 list-disc space-y-1">
                    <li>
                      StackSats is not liable for losses resulting from use of
                      the platform.
                    </li>
                    <li>
                      We do not guarantee the availability, reliability, or
                      accuracy of any content.
                    </li>
                    <li>Use the service at your own discretion and risk.</li>
                  </ul>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    6. Intellectual Property
                  </h2>
                  <p>
                    All materials on StackSats.ai—including content, branding,
                    software, and designs—are protected and owned by StackSats
                    or its licensors. Unauthorized use is prohibited.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    7. Prohibited Use
                  </h2>
                  <p>You may not:</p>
                  <ul className="mt-2 ml-4 list-disc space-y-1">
                    <li>
                      Use the platform for unlawful or fraudulent activities
                    </li>
                    <li>Scrape or extract data without permission</li>
                    <li>Share account access with others</li>
                  </ul>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    8. Modifications
                  </h2>
                  <p>
                    We reserve the right to modify these terms or the platform
                    at any time. Continued use after changes means you accept
                    the updated terms.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    9. Governing Law
                  </h2>
                  <p>
                    These terms are governed by Dutch law. Disputes shall be
                    submitted to the competent court in Amsterdam, the
                    Netherlands.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    10. Contact
                  </h2>
                  <p className="mb-3">StackSats.ai</p>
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
                      <span>Chamber of Commerce (KvK): 912397455</span>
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