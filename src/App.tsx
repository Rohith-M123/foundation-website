/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import MissionVision from "./components/MissionVision";
import ProgramsSection from "./components/ProgramsSection";
import ImpactBlock from "./components/ImpactBlock";
import SuccessStories from "./components/SuccessStories";
import InspirationalQuotes from "./components/InspirationalQuotes";
import GallerySection from "./components/GallerySection";
import EventSection from "./components/EventSection";
import VolunteerSection from "./components/VolunteerSection";
import DonationSection from "./components/DonationSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  // Scroll smooth anchor navigation
  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80; // approximate heights of Navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(sectionId);
    }
  };

  // Modern IntersectionObserver to track scroll location and activate navbar highlights
  useEffect(() => {
    const sections = [
      "hero",
      "about",
      "programs",
      "impact",
      "stories",
      "gallery",
      "events",
      "donations",
      "volunteer",
      "contact",
    ];

    const observerOptions = {
      root: null,
      rootMargin: "-100px 0px -40% 0px", // triggers when items cross substantial window midpoints
      threshold: 0.1,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <div className="min-h-screen text-natural-dark flex flex-col antialiased bg-natural-bg select-text">
      {/* Sticky Top-level Header menu */}
      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Main flow of sections layout */}
      <main className="flex-grow">
        {/* 1. Hero banner */}
        <Hero
          onDonateClick={() => handleNavigate("donations")}
          onVolunteerClick={() => handleNavigate("volunteer")}
        />

        {/* 2. Detailed About Sanctuary Story */}
        <AboutSection />

        {/* 3. Mission, Vision & Core Values */}
        <MissionVision />

        {/* 4. Pillars of Care Programs */}
        <ProgramsSection />

        {/* 5. Quantifiably Verified Impact Statistics */}
        <ImpactBlock />

        {/* 6. In-depth Emotional Success Stories */}
        <SuccessStories />

        {/* 7. Rotating Carousel of quotations */}
        <InspirationalQuotes />

        {/* 8. Photo memory grids */}
        <GallerySection />

        {/* 9. Interactive events intake scheduler */}
        <EventSection />

        {/* 10. Donation portal terminal */}
        <DonationSection />

        {/* 11. Custom volunteer mentor intake */}
        <VolunteerSection />

        {/* 12. Office triage location coordinates & direct mailing inputs */}
        <ContactSection />
      </main>

      {/* 13. Deep Copyright footer menu links */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

