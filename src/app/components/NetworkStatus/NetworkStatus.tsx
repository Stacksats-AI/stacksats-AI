"use client";

import React, { useState, useEffect } from "react";

const NetworkStatus: React.FC = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const updateOnlineStatus = () => {
      const online = navigator.onLine;
      setIsOnline(online);

      if (!online) {
        setShowNotification(true);
      } else if (!isOnline && online) {

        setShowNotification(true);
        setTimeout(() => setShowNotification(false), 3000);
      }
    };


    updateOnlineStatus();


    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);

    return () => {
      window.removeEventListener("online", updateOnlineStatus);
      window.removeEventListener("offline", updateOnlineStatus);
    };
  }, [isOnline]);

  if (!showNotification) return null;

  return (
    <div
      className={`fixed top-4 left-1/2 z-[99999] -translate-x-1/2 transform rounded-lg px-4 py-2 text-sm font-medium text-white shadow-lg transition-all duration-300 ${
      isOnline ? "bg-green-600" : "bg-red-600"}`
      }
      role="alert"
      aria-live="polite">

      {isOnline ?
      <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-300"></div>
          Back online
        </div> :

      <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-red-300"></div>
          No internet connection
        </div>
      }
    </div>);

};

export default NetworkStatus;