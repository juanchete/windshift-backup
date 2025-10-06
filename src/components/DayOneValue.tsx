import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import sailBackground from "@/assets/sail-background.png";
import { ScrollArrows } from "@/components/ScrollArrows";

export const DayOneValue = () => {
  const ref = useRef(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [currentPanel, setCurrentPanel] = useState(0);

  const [dealSize, setDealSize] = useState([50]);
  const [timeline, setTimeline] = useState([8]);
  const [vendorCount, setVendorCount] = useState([5]);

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

  const timeSavings = Math.round((timeline[0] * vendorCount[0] * 0.4));
  const costSavings = Math.round((dealSize[0] * vendorCount[0] * 0.15));

  const sections = [
    {
      id: "pilot",
      title: "Start with a scoped pilot",
      highlight: "pilot.",
    },
    {
      id: "roi",
      title: "ROI Calculator",
      subtitle: "See your potential savings",
    },
  ];

  return (
    <section className="relative min-h-screen gradient-navy overflow-hidden">
      {/* Background image with bright blue sail shapes */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: `url(${sailBackground})` }}
      />

      {/* Horizontal Snap Scroll Container */}
      <div ref={ref} className="relative h-screen">
        <ScrollArrows currentIndex={currentPanel} totalCount={sections.length} variant="dark" onNavigate={handleNavigate} />

        <div
          ref={scrollContainerRef}
          className="h-full overflow-x-auto overflow-y-hidden scrollbar-hide snap-x snap-mandatory"
        >
          <div className="flex h-full">
            {/* Panel 1: Pilot Information */}
            <motion.div
              className="flex-shrink-0 w-screen h-full snap-center snap-always px-4 sm:px-6 md:px-12 py-8 overflow-y-auto"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0, duration: 0.6 }}
            >
              <div className="max-w-4xl w-full mx-auto flex flex-col h-full justify-start sm:justify-center">
                <div className="space-y-6 sm:space-y-8 text-white text-center">
                  <motion.h2
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight font-heading"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2, duration: 0.8 }}
                  >
                    Start with a scoped <span className="text-accent">pilot.</span>
                  </motion.h2>

                  <motion.p
                    className="text-lg sm:text-xl md:text-2xl text-neutral max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4, duration: 0.8 }}
                  >
                    Bring a live deal or a proof dataset. We configure a lane and ship outputs fast.
                  </motion.p>
                </div>

                {/* Page Indicators */}
                <div className="flex items-center justify-center gap-2 mt-8 sm:mt-12">
                  {sections.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 sm:h-2 rounded-full transition-all ${
                        idx === 0
                          ? "w-6 sm:w-8 bg-white"
                          : "w-1.5 sm:w-2 bg-white/30"
                      }`}
                    />
                  ))}
                </div>

                {/* Scroll Hint */}
                <div className="text-center mt-4 sm:mt-6 text-neutral text-xs sm:text-sm animate-pulse">
                  <span className="hidden sm:inline">Scroll horizontally →</span>
                  <span className="sm:hidden">Swipe horizontally →</span>
                </div>
              </div>
            </motion.div>

            {/* Panel 2: ROI Calculator */}
            <motion.div
              className="flex-shrink-0 w-screen h-full snap-center snap-always px-4 sm:px-6 md:px-12 py-8 overflow-y-auto"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <div className="max-w-4xl w-full mx-auto flex flex-col h-full justify-start sm:justify-center">
                <div className="space-y-6 sm:space-y-8">
                  <motion.h2
                    className="text-3xl sm:text-4xl md:text-5xl text-white text-center font-heading"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2, duration: 0.8 }}
                  >
                    ROI Calculator
                  </motion.h2>

                  <Card className="bg-white p-6 sm:p-8 md:p-10 space-y-6 shadow-elegant">
                    <div className="space-y-6">
                      {/* Deal Size */}
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <label className="text-sm sm:text-base font-body text-muted-foreground">Deal Size (M)</label>
                          <span className="text-sm sm:text-base font-bold text-primary">${dealSize[0]}M</span>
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

                      {/* Timeline */}
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <label className="text-sm sm:text-base font-body text-muted-foreground">Timeline (weeks)</label>
                          <span className="text-sm sm:text-base font-bold text-primary">{timeline[0]} weeks</span>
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

                      {/* Vendor Count */}
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <label className="text-sm sm:text-base font-body text-muted-foreground">Vendor Count</label>
                          <span className="text-sm sm:text-base font-bold text-primary">{vendorCount[0]} vendors</span>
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

                    {/* Results */}
                    <div className="pt-6 border-t border-border space-y-4">
                      <motion.div
                        className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 sm:p-6"
                        key={timeSavings}
                        initial={{ scale: 1 }}
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="text-sm sm:text-base text-muted-foreground mb-1">Time Saved</p>
                        <p className="text-2xl sm:text-3xl md:text-4xl font-heading text-primary">{timeSavings} hours</p>
                      </motion.div>

                      <motion.div
                        className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 sm:p-6"
                        key={costSavings}
                        initial={{ scale: 1 }}
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="text-sm sm:text-base text-muted-foreground mb-1">Cost Reduction</p>
                        <p className="text-2xl sm:text-3xl md:text-4xl font-heading text-primary">${costSavings}K</p>
                      </motion.div>
                    </div>
                  </Card>
                </div>

                {/* Page Indicators */}
                <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
                  {sections.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 sm:h-2 rounded-full transition-all ${
                        idx === 1
                          ? "w-6 sm:w-8 bg-white"
                          : "w-1.5 sm:w-2 bg-white/30"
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
