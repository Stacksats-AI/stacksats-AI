import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";




export const navigateToAlertsWithLoading = (router: AppRouterInstance) => {

  const isStandalone = window.matchMedia("(display-mode: standalone)").matches;
  const isInWebAppiOS =
  (window.navigator as unknown as {standalone?: boolean;}).standalone ===
  true;
  const isPWA = isStandalone || isInWebAppiOS;

  if (isPWA) {

    sessionStorage.setItem("navigating-to-alerts", "true");
  }


  router.push("/alerts");
};


export const navigateToAlertsWithLoadingBrowser = (
router: AppRouterInstance,
startLoading: () => void,
stopLoading: () => void) =>
{

  const isStandalone = window.matchMedia("(display-mode: standalone)").matches;
  const isInWebAppiOS =
  (window.navigator as unknown as {standalone?: boolean;}).standalone ===
  true;
  const isPWA = isStandalone || isInWebAppiOS;

  if (isPWA) {

    router.push("/alerts");
    return;
  }


  startLoading();

  try {

    router.push("/alerts");


    const stopTimer = setTimeout(() => {
      stopLoading();
    }, 1000);


    const maxWaitTimeout = setTimeout(() => {
      stopLoading();
    }, 3000);


    return () => {
      clearTimeout(stopTimer);
      clearTimeout(maxWaitTimeout);
    };
  } catch (error) {
    console.error("Navigation error:", error);
    stopLoading();
  }
};


export const isPWAMode = () => {
  if (typeof window === "undefined") return false;

  const isStandalone = window.matchMedia("(display-mode: standalone)").matches;
  const isInWebAppiOS =
  (window.navigator as unknown as {standalone?: boolean;}).standalone ===
  true;

  return isStandalone || isInWebAppiOS;
};