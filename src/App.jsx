import React, { useCallback, useMemo, useState } from "react";
import { NAV_LINKS } from "./data/navigation";
import { useTheme } from "./hooks/useTheme";
import { useScrollPosition } from "./hooks/useScrollPosition";
import { Navbar } from "./sections/Navbar";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Services } from "./sections/Services";
import { CateringMenu } from "./sections/CateringMenu";
import { Gallery } from "./sections/Gallery";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { AnchorLink } from "./components/ui/AnchorLink";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => NAV_LINKS.map((item) => item.id), []);
  const { isScrolled, activeSection } = useScrollPosition(sectionIds);
  const [selectedEventType, setSelectedEventType] = useState("");

  const handleNavigate = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle) => {
      setSelectedEventType(serviceTitle);
      handleNavigate("contact");
    },
    [handleNavigate],
  );

  const handleRequestCustomMenu = useCallback(() => {
    setSelectedEventType("Catering & Hospitality");
    handleNavigate("contact");
  }, [handleNavigate]);

  return (
    <div className="min-h-screen surface-main">
      <AnchorLink
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-gold-primary focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-obsidian"
      >
        Skip to main content
      </AnchorLink>

      <Navbar
        isScrolled={isScrolled}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <Hero onNavigate={handleNavigate} />
        <About onNavigate={handleNavigate} />
        <Services onSelectService={handleSelectService} />
        <CateringMenu onRequestCustomMenu={handleRequestCustomMenu} />
        <Gallery />
        <Contact preselectedEventType={selectedEventType} />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectService={handleSelectService}
      />
    </div>
  );
}
