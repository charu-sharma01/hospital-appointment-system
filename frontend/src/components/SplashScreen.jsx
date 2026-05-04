import { useEffect, useState } from "react";
import "./SplashScreen.css";

function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setExiting(true), 3300);
    const removeTimer = setTimeout(() => setVisible(false), 4000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div className={`splash-screen ${exiting ? "splash-screen--hidden" : ""}`}>
      <div className="splash-blob splash-blob--top-left" />
      <div className="splash-blob splash-blob--bottom-right" />
      <div className="splash-blob splash-blob--bottom-left" />

      <div className="splash-card">
        <div className="logo-ring">
          <div className="logo">+</div>
        </div>

        <div className="splash-copy">
          <h1 className="splash-title">MEDISLOT</h1>
          <p className="splash-tagline">Smart Health Scheduling</p>
        </div>

        <div className="loading-bar">
          <span className="loading-bar__fill" />
        </div>
      </div>
    </div>
  );
}

export default SplashScreen;
