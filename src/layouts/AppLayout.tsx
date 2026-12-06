import type { ReactNode } from "react";
import { Footer, Header } from "../app/shared";
import SitewideCharacterGravity from "../components/SitewideCharacterGravity";
import AdsterraIntegration from "../components/AdsterraIntegration";

export default function AppLayout({theme,onThemeToggle,children}:{theme:"light"|"dark";onThemeToggle:()=>void;children:ReactNode}) {
  return <div className="app-frame">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header theme={theme} onThemeToggle={onThemeToggle}/>
    <AdsterraIntegration/>
    {children}
    <Footer/>
    <SitewideCharacterGravity/>
  </div>;
}
