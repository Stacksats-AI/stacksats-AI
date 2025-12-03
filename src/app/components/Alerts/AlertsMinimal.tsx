"use client";


export default function AlertsMinimal() {
  return (
    <section className="relative h-full min-h-[100svh] bg-white">
      <div className="container mx-auto flex h-full w-full flex-col items-center justify-center px-6 py-24">
        <h1 className="text-4xl font-bold text-black mb-8">Alerts</h1>
        <p className="text-lg text-gray-600">
          Minimal test version - if this works, we add features back slowly
        </p>
        
        <div className="mt-8 flex w-full max-w-2xl flex-col gap-4">
          <div className="rounded-3xl border border-black/30 bg-white px-6 py-4">
            <span className="text-xl font-semibold text-black">Bitcoin</span>
            <p className="text-sm text-gray-600 mt-2">BTC breaks key resistance</p>
          </div>
          
          <div className="rounded-3xl border border-black/30 bg-white px-6 py-4">
            <span className="text-xl font-semibold text-black">Ethereum</span>
            <p className="text-sm text-gray-600 mt-2">ETH golden cross detected</p>
          </div>
        </div>
      </div>
    </section>);

}