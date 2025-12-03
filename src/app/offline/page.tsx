export default function OfflinePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="mb-4 text-2xl font-bold text-white">Offline</h1>
      <p className="max-w-md text-sm text-gray-300">
        Je lijkt geen netwerkverbinding te hebben. Probeer later opnieuw of
        controleer je internetinstellingen. Bepaalde functionaliteit zoals live
        alerts en verificatie werken alleen met verbinding.
      </p>
      <p className="mt-6 text-xs text-gray-500">
        Deze offline pagina is beperkt; zodra je weer online bent wordt de app
        automatisch vernieuwd.
      </p>
    </main>);

}