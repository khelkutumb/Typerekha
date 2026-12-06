import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import "./ads.css";

type Consent = "accepted" | "rejected" | null;
type BannerConfig = { kind: "banner"; key: string; width: number; height: number } | { kind: "native"; key: string };

const CONSENT_KEY = "typerekha_advertising_consent_v1";
const SOCIAL_BAR_SRC = "https://bauval.org/14/185b0096fe596669f43ee3e899bd34d8";
const POPUNDER_SRC = "https://abscloud.org/1/f1020deb69739ae9f2b8d2fafe69b60f";
const SMARTLINK_URL = "https://araplhn.org/4/862847a365e4a63ebe29fbba1b4a1897";

const PAGE_ADS: Record<string, BannerConfig> = {
  "/": { kind: "banner", key: "c5f67c1d6fe78abb4e1b2fb819eab8b9", width: 728, height: 90 },
  "/": { kind: "banner", key: "c5f67c1d6fe78abb4e1b2fb819eab8b9", width: 728, height: 90 },
  "/about": { kind: "banner", key: "4de9c1f28e07c2a5033fe66d00b7bd06", width: 300, height: 250 },
  "/contact": { kind: "banner", key: "05442c28bea15bf0c5a34eea09a6f9aa", width: 160, height: 600 },
  "/how-it-works": { kind: "native", key: "e3aac26b84601f723895e66b16447f0f" },
  "/keyboard-guide": { kind: "banner", key: "1cfb46c562632139a72c87d8b7411588", width: 468, height: 60 },
  "/typing-speed-guide": { kind: "banner", key: "47e5c0914fd56c573d39fbee5980f071", width: 160, height: 300 },
  "/typing-practice-plan": { kind: "banner", key: "c5f67c1d6fe78abb4e1b2fb819eab8b9", width: 728, height: 90 },
  "/accessibility": { kind: "banner", key: "cc965dd8b87ce6e87a3de05349b24ebd", width: 320, height: 50 }
};

declare global {
  interface Window {
    atOptions?: { key: string; format: string; height: number; width: number; params: Record<string, never> };
    __typerekhaGlobalAdsLoaded?: boolean;
  }
}

function AdSlot({ config }: { config: BannerConfig }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const activeConfig = useMemo<BannerConfig>(() => (
    config.kind === "banner" && config.width >= 468 && isMobile
      ? { kind: "banner", key: "cc965dd8b87ce6e87a3de05349b24ebd", width: 320, height: 50 }
      : config
  ), [config, isMobile]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const container = containerRef.current;
    if (!wrapper || !container) return;

    if (activeConfig.kind === "banner") {
      window.atOptions = {
        key: activeConfig.key,
        format: "iframe",
        height: activeConfig.height,
        width: activeConfig.width,
        params: {}
      };
      const script = document.createElement("script");
      script.src = `https://bauval.org/22/${activeConfig.key}`;
      script.async = false;
      script.setAttribute("data-cfasync", "false");
      script.dataset.typerekhaBanner = activeConfig.key;
      container.appendChild(script);
      return () => {
        script.remove();
        if (window.atOptions?.key === activeConfig.key) delete window.atOptions;
      };
    }

    const script = document.createElement("script");
    script.src = `https://bauval.org/21/${activeConfig.key}`;
    script.async = true;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");
    script.dataset.typerekhaNative = activeConfig.key;
    wrapper.insertBefore(script, container);
    return () => script.remove();
  }, [activeConfig]);

  return (
    <section className={`typerekha-ad-slot ${activeConfig.kind === "native" ? "typerekha-ad-native" : ""}`} aria-label="Advertisement">
      <span className="typerekha-ad-label">Advertisement</span>
      <div ref={wrapperRef} className="typerekha-ad-content">
        <div
          ref={containerRef}
          id={activeConfig.kind === "native" ? `container-${activeConfig.key}` : undefined}
        />
      </div>
    </section>
  );
}

export default function AdsterraIntegration() {
  const location = useLocation();
  const [consent, setConsent] = useState<Consent>(null);
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (saved === "accepted" || saved === "rejected") setConsent(saved);
      else setShowConsent(true);
    } catch {
      setShowConsent(true);
    }
  }, []);

  useEffect(() => {
    const openSettings = () => setShowConsent(true);
    window.addEventListener("typerekha:open-cookie-settings", openSettings);
    return () => window.removeEventListener("typerekha:open-cookie-settings", openSettings);
  }, []);

  useEffect(() => {
    if (consent !== "accepted" || window.__typerekhaGlobalAdsLoaded) return;
    window.__typerekhaGlobalAdsLoaded = true;

    const popunder = document.createElement("script");
    popunder.src = POPUNDER_SRC;
    popunder.async = true;
    popunder.setAttribute("data-cfasync", "false");
    popunder.dataset.typerekhaPopunder = "true";
    document.head.appendChild(popunder);

    const socialBar = document.createElement("script");
    socialBar.src = SOCIAL_BAR_SRC;
    socialBar.async = true;
    socialBar.setAttribute("data-cfasync", "false");
    socialBar.dataset.typerekhaSocialBar = "true";
    document.body.appendChild(socialBar);
  }, [consent]);

  function chooseConsent(choice: Exclude<Consent, null>) {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ads remain disabled if the browser cannot save the visitor's choice.
      if (choice === "accepted") return;
    }
    if (choice === "rejected" && consent === "accepted") {
      window.location.reload();
      return;
    }
    setConsent(choice);
    setShowConsent(false);
  }

  const path = location.pathname.replace(/\/+$/u, "") || "/";
  const config = PAGE_ADS[path];
  const showSponsoredLink = Boolean(config);

  return (
    <>
      {consent === "accepted" && config ? <AdSlot key={path} config={config} /> : null}
      {consent === "accepted" && showSponsoredLink ? (
        <aside className="typerekha-sponsored-link" aria-label="Sponsored link">
          <span>Sponsored link</span>
          <a href={SMARTLINK_URL} target="_blank" rel="sponsored noopener noreferrer">Explore this sponsored resource ↗</a>
        </aside>
      ) : null}
      {showConsent ? (
        <aside className="typerekha-cookie-consent" role="dialog" aria-label="Advertising and cookie choices">
          <div className="typerekha-cookie-copy">
            <strong>Advertising and cookies</strong>
            <p>Typerekha uses Adsterra advertising. Optional ad scripts and advertising cookies load only if you accept. You can reject them and still use the site.</p>
            <a href="/cookie-policy">Read the cookie policy</a>
          </div>
          <div className="typerekha-cookie-actions">
            <button type="button" className="typerekha-cookie-accept" onClick={() => chooseConsent("accepted")}>Accept advertising</button>
            <button type="button" className="typerekha-cookie-reject" onClick={() => chooseConsent("rejected")}>Reject optional ads</button>
          </div>
        </aside>
      ) : null}
    </>
  );
}
