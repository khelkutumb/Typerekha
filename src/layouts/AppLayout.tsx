import { useEffect, useState } from "react";
import type { ComponentType, ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Footer, Header } from "../app/shared";
import AdsterraIntegration from "../components/AdsterraIntegration";

function DeferredHomeGravity() {
  const location = useLocation();
  const [Gravity, setGravity] = useState<ComponentType | null>(null);

  useEffect(() => {
    if (location.pathname !== "/") {
      setGravity(null);
      return;
    }

    let cancelled = false;
    const loadGravity = () => {
      import("../components/SitewideCharacterGravity")
        .then((module) => {
          if (!cancelled) setGravity(() => module.default);
        })
        .catch(() => {
          // The decorative effect is optional; the page remains fully usable if it fails to load.
        });
    };

    window.addEventListener("scroll", loadGravity, { once: true, passive: true });
    return () => {
      cancelled = true;
      window.removeEventListener("scroll", loadGravity);
    };
  }, [location.pathname]);

  return Gravity ? <Gravity /> : null;
}

export default function AppLayout({theme,onThemeToggle,children}:{theme:"light"|"dark";onThemeToggle:()=>void;children:ReactNode}) {
  return <div className="app-frame">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header theme={theme} onThemeToggle={onThemeToggle}/>
    <AdsterraIntegration/>
    {children}
    <Footer/>
    <DeferredHomeGravity/>
  </div>;
}
