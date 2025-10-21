import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import {
  Calculator,
  Users
} from "lucide-react";
import whatYouGetBackground from "@/assets/what-you-get-background.png";
import { ScrollArrows } from "@/components/ScrollArrows";

export const TabbedContent = () => {
  const ref = useRef(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [currentPanel, setCurrentPanel] = useState(0);

  // ROI Calculator state
  const [dealSize, setDealSize] = useState([50]);
  const [timeline, setTimeline] = useState([8]);
  const [vendorCount, setVendorCount] = useState([5]);

  const timeSavings = Math.round((timeline[0] * vendorCount[0] * 0.4));
  const costSavings = Math.round((dealSize[0] * vendorCount[0] * 0.15));

  const sections = [
    { id: "roi", icon: Calculator, title: "ROI Calculator" },
    { id: "demo", icon: Users, title: "Get Started" },
  ];

  // Track scroll position to update current panel
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const panelWidth = container.clientWidth;
      const newPanel = Math.round(scrollLeft / panelWidth);
      setCurrentPanel(newPanel);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (direction: "prev" | "next") => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const panelWidth = container.clientWidth;
    const targetPanel = direction === "next" ? currentPanel + 1 : currentPanel - 1;

    container.scrollTo({
      left: targetPanel * panelWidth,
      behavior: "smooth"
    });
  };

  return (
    <section className="relative min-h-screen bg-white overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${whatYouGetBackground})` }}
      />

      {/* Scroll Arrows */}
      <ScrollArrows currentIndex={currentPanel} totalCount={sections.length} variant="light" onNavigate={handleNavigate} />

      {/* Horizontal Snap Scroll Container */}
      <div ref={ref} className="relative h-screen">
        <div
          ref={scrollContainerRef}
          className="h-full overflow-x-auto overflow-y-hidden scrollbar-hide snap-x snap-mandatory"
        >
          <div className="flex h-full">
            {/* Panel 1: ROI Calculator */}
            <motion.div
              className="flex-shrink-0 w-screen h-full snap-center snap-always px-4 sm:px-6 md:px-12 py-8 overflow-y-auto"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <div className="max-w-5xl w-full mx-auto flex flex-col h-full justify-start sm:justify-center">
                <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
                  {/* Left content */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-secondary/10 flex items-center justify-center">
                        <Calculator className="w-7 h-7 sm:w-8 sm:h-8 text-secondary" />
                      </div>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl text-primary leading-tight font-heading">
                        Calculate your <span className="text-secondary">savings</span>
                      </h2>
                    </div>

                    <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                      See how WindShift reduces time and costs across your diligence workflow.
                    </p>

                    <div className="space-y-3 sm:space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-secondary text-sm font-bold">✓</span>
                        </div>
                        <p className="text-sm sm:text-base text-muted-foreground">Reduce vendor coordination time by 40%</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-secondary text-sm font-bold">✓</span>
                        </div>
                        <p className="text-sm sm:text-base text-muted-foreground">Cut document processing from days to hours</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-secondary text-sm font-bold">✓</span>
                        </div>
                        <p className="text-sm sm:text-base text-muted-foreground">Lower operational costs by 15%</p>
                      </div>
                    </div>
                  </div>

                  {/* Right widget - ROI Calculator */}
                  <Card className="bg-white p-6 sm:p-8 space-y-6 shadow-elegant border-2">
                    <h3 className="text-xl sm:text-2xl font-heading text-primary">ROI Calculator</h3>

                    <div className="space-y-6">
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <label className="text-sm font-medium text-muted-foreground">Deal Size (M)</label>
                          <span className="text-sm font-bold text-primary">${dealSize[0]}M</span>
                        </div>
                        <Slider
                          value={dealSize}
                          onValueChange={setDealSize}
                          min={10}
                          max={500}
                          step={10}
                          className="w-full"
                        />
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <label className="text-sm font-medium text-muted-foreground">Timeline (weeks)</label>
                          <span className="text-sm font-bold text-primary">{timeline[0]} weeks</span>
                        </div>
                        <Slider
                          value={timeline}
                          onValueChange={setTimeline}
                          min={1}
                          max={24}
                          step={1}
                          className="w-full"
                        />
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <label className="text-sm font-medium text-muted-foreground">Vendor Count</label>
                          <span className="text-sm font-bold text-primary">{vendorCount[0]} vendors</span>
                        </div>
                        <Slider
                          value={vendorCount}
                          onValueChange={setVendorCount}
                          min={1}
                          max={15}
                          step={1}
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div className="pt-6 border-t border-border space-y-4">
                      <motion.div
                        className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4"
                        key={timeSavings}
                        initial={{ scale: 1 }}
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="text-sm text-muted-foreground mb-1">Time Saved</p>
                        <p className="text-2xl sm:text-3xl font-heading text-primary">{timeSavings} hours</p>
                      </motion.div>

                      <motion.div
                        className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4"
                        key={costSavings}
                        initial={{ scale: 1 }}
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="text-sm text-muted-foreground mb-1">Cost Reduction</p>
                        <p className="text-2xl sm:text-3xl font-heading text-primary">${costSavings}K</p>
                      </motion.div>
                    </div>
                  </Card>
                </div>

                {/* Page Indicators */}
                <div className="flex items-center justify-center gap-2 mt-8 sm:mt-12">
                  {sections.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 sm:h-2 rounded-full transition-all ${
                        idx === 0
                          ? "w-6 sm:w-8 bg-primary"
                          : "w-1.5 sm:w-2 bg-primary/30"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Panel 2: Get Started */}
            <motion.div
              className="flex-shrink-0 w-screen h-full snap-center snap-always px-4 sm:px-6 md:px-12 py-8 overflow-y-auto"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <div className="max-w-4xl w-full mx-auto flex flex-col h-full justify-start sm:justify-center">
                <div className="space-y-6 sm:space-y-8">
                  <div className="text-center space-y-6">
                    <div className="flex items-center justify-center gap-4">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl bg-accent/10 flex items-center justify-center">
                        <Users className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-accent" />
                      </div>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary leading-tight font-heading">
                        Start with a <span className="text-accent">structured demo.</span>
                      </h2>
                    </div>

                    <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                      Get up and running quickly with our B2B SaaS platform. No complex setup required.
                    </p>
                  </div>

                  {/* Getting Started Process Cards */}
                  <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
                    <Card className="p-4 sm:p-6 space-y-4 text-left shadow-elegant hover:shadow-hover transition-smooth">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-heading text-lg sm:text-xl">
                        1
                      </div>
                      <h3 className="text-lg sm:text-xl font-heading text-primary">Book a Demo</h3>
                      <p className="text-sm text-muted-foreground">
                        Schedule a personalized walkthrough to see how WindShift fits your diligence workflow.
                      </p>
                    </Card>

                    <Card className="p-4 sm:p-6 space-y-4 text-left border-2 border-secondary shadow-hover">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-heading text-lg sm:text-xl">
                        2
                      </div>
                      <h3 className="text-lg sm:text-xl font-heading text-primary">Quick Onboarding</h3>
                      <p className="text-sm text-muted-foreground">
                        Get your team up to speed with guided setup and intuitive workflows designed for rapid adoption.
                      </p>
                    </Card>

                    <Card className="p-4 sm:p-6 space-y-4 text-left shadow-elegant hover:shadow-hover transition-smooth">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-heading text-lg sm:text-xl">
                        3
                      </div>
                      <h3 className="text-lg sm:text-xl font-heading text-primary">Start Analyzing</h3>
                      <p className="text-sm text-muted-foreground">
                        Begin using WindShift immediately to accelerate your diligence process and gain insights faster.
                      </p>
                    </Card>
                  </div>

                  <p className="text-center text-muted-foreground text-sm sm:text-base pt-4">
                    Most teams are productive within days, not weeks
                  </p>
                </div>

                {/* Page Indicators */}
                <div className="flex items-center justify-center gap-2 mt-8 sm:mt-12">
                  {sections.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 sm:h-2 rounded-full transition-all ${
                        idx === 1
                          ? "w-6 sm:w-8 bg-primary"
                          : "w-1.5 sm:w-2 bg-primary/30"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
