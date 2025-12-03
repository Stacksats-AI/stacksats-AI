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
              <Balancer>Privacy Policy – StackSats.ai</Balancer>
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
                This privacy policy explains how StackSats.ai processes your
                personal data in accordance with the General Data Protection
                Regulation (GDPR).
              </p>

              <div className="mt-8 space-y-6 sm:space-y-8">
                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    1. Controller
                  </h2>
                  <p>
                    StackSats.ai
                    <br />
                    Chamber of Commerce (KvK) number: 91239745
                    <br />
                    Email: info@stacksats.ai
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    2. Data We Collect
                  </h2>
                  <p>We may collect the following personal data:</p>
                  <ul className="mt-2 ml-4 list-disc space-y-1">
                    <li>Name and email address</li>
                    <li>IP address</li>
                    <li>Account credentials (passwords are encrypted)</li>
                    <li>Usage data (login times, click behavior)</li>
                    <li>Payment data (processed via external providers)</li>
                    <li>API/wallet information (optional)</li>
                  </ul>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    3. Purpose of Processing
                  </h2>
                  <p>We process your data to:</p>
                  <ul className="mt-2 ml-4 list-disc space-y-1">
                    <li>Provide access to our platform</li>
                    <li>Send alerts and notifications</li>
                    <li>Improve our services</li>
                    <li>Process payments</li>
                    <li>Communicate with users</li>
                    <li>Comply with legal obligations</li>
                  </ul>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    4. Third Parties
                  </h2>
                  <p>
                    We only share your data with third-party service providers
                    where necessary, such as:
                  </p>
                  <ul className="mt-2 ml-4 list-disc space-y-1">
                    <li>Payment processors</li>
                    <li>Hosting providers</li>
                    <li>Analytics tools (only anonymized)</li>
                  </ul>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    5. Retention
                  </h2>
                  <p>
                    We retain personal data only as long as necessary for the
                    purposes mentioned, or as required by law. Your account and
                    data will be deleted upon request or termination.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    6. Security
                  </h2>
                  <p>
                    We apply appropriate technical and organizational measures
                    to protect your data, including encryption, firewalls, and
                    strict access controls.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    7. Your Rights
                  </h2>
                  <p>You have the right to:</p>
                  <ul className="mt-2 ml-4 list-disc space-y-1">
                    <li>Access, rectify, or erase your data</li>
                    <li>Withdraw consent</li>
                    <li>Object to processing</li>
                    <li>Request data portability</li>
                  </ul>
                  <p className="mt-3">
                    To exercise your rights, contact us at{" "}
                    <a
                      href="mailto:info@stacksats.ai"
                      className="font-medium text-blue-600 hover:text-blue-800">

                      info@stacksats.ai
                    </a>
                    .
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    8. Cookies
                  </h2>
                  <p>
                    We only use functional and anonymized analytical cookies. We
                    do not use tracking cookies without your consent.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>);

}