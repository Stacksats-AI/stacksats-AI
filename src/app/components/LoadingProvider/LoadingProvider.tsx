"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode } from
"react";

interface LoadingContextType {
  showLoading: boolean;
  startLoading: () => void;
  stopLoading: () => void;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
};

interface LoadingProviderProps {
  children: ReactNode;
}

export const LoadingProvider = ({ children }: LoadingProviderProps) => {
  const [showLoading, setShowLoading] = useState(false);

  const startLoading = () => {

    window.scrollTo(0, 0);
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = "0";
    document.body.style.left = "0";
    document.body.style.width = "100%";
    document.body.style.height = "100%";
    document.documentElement.style.overflow = "hidden";
    setShowLoading(true);
  };

  const stopLoading = () => {

    document.body.style.overflow = "";
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.width = "";
    document.body.style.height = "";
    document.documentElement.style.overflow = "";
    setShowLoading(false);
  };


  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.width = "";
      document.body.style.height = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <LoadingContext.Provider value={{ showLoading, startLoading, stopLoading }}>
      {children}

      
      {showLoading &&
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "#002b4e",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2147483647
        }}>

          
          <div style={{ position: "relative", marginBottom: "2rem" }}>
            <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "150px",
              height: "150px",
              background:
              "radial-gradient(circle, rgba(8,161,242,0.4) 0%, transparent 70%)",
              borderRadius: "50%"
            }} />

            
            <img
            src="/favicon.svg"
            alt="StackSats Logo"
            style={{
              width: "96px",
              height: "96px",
              position: "relative",
              zIndex: 1,
              filter: "drop-shadow(0 0 20px rgba(8,161,242,0.8))",
              imageRendering: "-webkit-optimize-contrast"
            }} />

          </div>

          <h1
          style={{
            color: "white",
            fontSize: "1.875rem",
            fontWeight: "bold",
            letterSpacing: "0.05em",
            marginBottom: "0.75rem"
          }}>

            StackSats
          </h1>
          <p style={{ color: "rgba(8,161,242,0.8)", fontSize: "0.875rem" }}>
            AI-Driven Crypto Alerts
          </p>

          <div style={{ display: "flex", gap: "0.5rem", marginTop: "2rem" }}>
            <div
            style={{
              width: "8px",
              height: "8px",
              backgroundColor: "#08a1f2",
              borderRadius: "50%",
              animation: "loadingBounce 1s ease-in-out infinite"
            }} />

            <div
            style={{
              width: "8px",
              height: "8px",
              backgroundColor: "#08a1f2",
              borderRadius: "50%",
              animation: "loadingBounce 1s ease-in-out infinite 0.1s"
            }} />

            <div
            style={{
              width: "8px",
              height: "8px",
              backgroundColor: "#08a1f2",
              borderRadius: "50%",
              animation: "loadingBounce 1s ease-in-out infinite 0.2s"
            }} />

          </div>

          <style jsx global>{`
            @keyframes loadingBounce {
              0%,
              100% {
                transform: translateY(0);
              }
              50% {
                transform: translateY(-10px);
              }
            }
          `}</style>
        </div>
      }
    </LoadingContext.Provider>);

};