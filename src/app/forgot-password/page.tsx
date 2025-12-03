import Image from "next/image";
import ForgotPassword from "../components/ForgotPassword/ForgotPassword";

export default function ForgotPasswordPage() {
  return (
    <section className="relative flex min-h-[100svh] flex-col font-sans">
      
      <div className="fixed inset-0 z-0 h-full w-full overflow-hidden">
        
        <div className="3xl:-top-[0%] 3xl:left-[0%] absolute -top-[10%] -left-[10%] h-[120%] w-[120%] transform ease-out">
          <Image
            src="/bg-white-1.svg"
            alt="StackSats abstract blue vector background SVG"
            fill
            className="object-cover"
            loading="lazy"
            style={{ objectPosition: "center" }} />

        </div>

        
        <div className="3xl:top-0 3xl:left-[20%] 3xl:h-[120%] absolute top-[5%] -right-[20%] h-full w-full scale-140 -rotate-0 transform ease-out">
          <Image
            src="/bg-white-2.svg"
            alt="StackSats secondary abstract blue vector background SVG"
            fill
            className="object-cover"
            loading="lazy"
            sizes="100vw"
            style={{ objectPosition: "center" }} />

        </div>

        
        <div className="absolute top-[25%] left-[10%] h-full w-full transform ease-out">
          <Image
            src="/bg-white-3.svg"
            alt="StackSats tertiary abstract blue vector background SVG"
            fill
            className="object-cover"
            loading="lazy"
            sizes="100vw"
            style={{ objectPosition: "center" }} />

        </div>
      </div>

      
      <div className="relative z-10 flex min-h-[100svh] flex-col">
        
        <div className="container mx-auto flex flex-1 items-center justify-center p-4">
          <ForgotPassword />
        </div>
      </div>
    </section>);

}