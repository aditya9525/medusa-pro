"use client";
import { useEffect, useState } from "react";

export default function LoadingOverlay({ children }) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <>
      {!isLoaded && (
        <div id="loading-overlay" style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: '#fff',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div></div>
        </div>
      )}
      <main className="relative" style={{ opacity: isLoaded ? 1 : 0 }}>{children}</main>
    </>
  );
}