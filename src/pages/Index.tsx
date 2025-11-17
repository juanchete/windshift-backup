import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { TabbedContent } from "@/components/TabbedContent";
import { ProofAndCTA } from "@/components/ProofAndCTA";
import { Footer } from "@/components/Footer";

const Index = () => {
  const location = useLocation();

  // Scroll to top when component mounts or route changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <>
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Section 1: Hero - Full screen entry point */}
        <Hero />

        {/* Section 2: Problem - Compressed to 60vh */}
        <Problem />

        {/* Section 3: Solution - Compressed to 60vh */}
        <Solution />

        {/* Section 4: Tabbed Content - ROI Calculator, Capabilities, Pilot Info */}
        <TabbedContent />

        {/* Section 5: Social Proof & CTA - Compressed to 60vh */}
        <ProofAndCTA />
      </main>
      <Footer />
    </>
  );
};

export default Index;
