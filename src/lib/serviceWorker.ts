export const registerServiceWorker = () => {
  if (
    process.env.NODE_ENV === "development" ||
    !(typeof window !== "undefined" && "serviceWorker" in navigator)
  ) {
    return;
  }
  if (typeof window !== "undefined" && "serviceWorker" in navigator) {
    window.addEventListener("load", async () => {
      try {
        const registration = await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
        });

        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener("statechange", () => {
              if (newWorker.state === "installed") {
                if (navigator.serviceWorker.controller) {
                } else {
                }
              }
            });
          }
        });
      } catch (error) {}
    });
  }
};

export const unregisterServiceWorker = () => {
  if (typeof window !== "undefined" && "serviceWorker" in navigator) {
    navigator.serviceWorker.ready
      .then((registration) => {
        registration.unregister();
      })
      .catch((error) => {
        console.error(error.message);
      });
  }
};
