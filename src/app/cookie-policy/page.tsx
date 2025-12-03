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
              <Balancer>Cookie Policy – StackSats.ai</Balancer>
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
                At StackSats.ai, we use cookies to ensure our platform functions
                properly and to improve the user experience. This policy
                explains what cookies are, what types we use, and how they are
                handled.
              </p>

              <div className="mt-8 space-y-6 sm:space-y-8">
                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    1. What are cookies?
                  </h2>
                  <p>
                    Cookies are small text files placed on your computer, tablet
                    or smartphone when you visit a website. They help websites
                    function properly and collect useful information about user
                    behavior.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    2. What types of cookies does StackSats.ai use?
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <h3 className="mb-2 text-base font-medium text-[#002B4E] sm:text-lg">
                        🍪 Functional cookies (required)
                      </h3>
                      <p>
                        These cookies are essential for the operation of our
                        website. For example, they allow users to remain logged
                        in and retain their preferences. These cookies do not
                        require your consent.
                      </p>
                    </div>
                    <div>
                      <h3 className="mb-2 text-base font-medium text-[#002B4E] sm:text-lg">
                        📊 Anonymous analytical cookies
                      </h3>
                      <p className="mb-3">
                        We use privacy-friendly analytical cookies to collect
                        anonymized data about how visitors use our website—such
                        as which pages are viewed and how often. This helps us
                        improve the performance and content of our platform.
                      </p>
                      <p className="mb-2">
                        We use tools like Matomo or Plausible Analytics, which:
                      </p>
                      <ul className="ml-4 list-disc space-y-1">
                        <li>Do not store full IP addresses</li>
                        <li>Do not share data with third parties</li>
                        <li>Do not build user profiles</li>
                      </ul>
                      <p className="mt-3">
                        Because these cookies are anonymous and used solely for
                        internal statistics, no consent is required under the
                        GDPR and ePrivacy Directive.
                      </p>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    3. No tracking or marketing cookies
                  </h2>
                  <p>
                    We do not use third-party tracking cookies (e.g. Google
                    Analytics, Meta/Facebook Pixel, or advertising networks).
                    Your browsing behavior is not tracked or shared with any
                    external parties.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    4. Cookie control
                  </h2>
                  <p>
                    Because we only use essential and privacy-friendly cookies,
                    a cookie banner is not required. However, you can delete or
                    block cookies at any time through your browser settings.
                  </p>
                </section>

                <section>
                  <h2 className="mb-3 text-lg font-semibold text-[#002B4E] sm:mb-4 sm:text-xl">
                    5. Questions?
                  </h2>
                  <p className="mb-3 leading-relaxed">
                    If you have any questions about our cookie usage or your
                    privacy, please feel free to contact us:
                  </p>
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
                      <span>Dutch Chamber of Commerce (KvK): 91239745</span>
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