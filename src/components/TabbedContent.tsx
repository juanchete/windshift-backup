import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import {
  Calculator,
  ShoppingCart,
  Users,
  Database,
  FileText,
  Rocket
} from "lucide-react";
import whatYouGetBackground from "@/assets/what-you-get-background.png";
import { ScrollArrows } from "@/components/ScrollArrows";

interface ICapability {
  icon: any;
  title: string;
  description: string;
  badge: string;
  badgeVariant: "success" | "beta" | "horizon";
}

const capabilities: ICapability[] = [
  {
    icon: ShoppingCart,
    title: "WindShift Exchange",
    description: "Access external vendors and WindShift data sources. Seamlessly integrate third-party data and services into your workflow.",
    badge: "Available now",
    badgeVariant: "success"
  },
  {
    icon: Users,
    title: "WindShift Workspace",
    description: "Orchestrate workflows with agent teams and domain-specific tools. Collaborative intelligence at scale.",
    badge: "Available now",
    badgeVariant: "success"
  },
  {
    icon: Database,
    title: "Project Knowledge Base",
    description: "Centralized repository for documents and insights. Your institutional memory, always accessible.",
    badge: "Available now",
    badgeVariant: "success"
  },
  {
    icon: FileText,
    title: "Document Intelligence",
    description: "AI-powered document processing, collections management, and agentic retrieval. Extract insights automatically.",
    badge: "Available now",
    badgeVariant: "success"
  }
];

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
    { id: "capabilities", icon: Rocket, title: "Capabilities" },
    { id: "roi", icon: Calculator, title: "ROI Calculator" },
    { id: "pilot", icon: Users, title: "Start a Pilot" },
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
            {/* Panel 1: Capabilities */}
            <motion.div
              className="flex-shrink-0 w-screen h-full snap-center snap-always px-4 sm:px-6 md:px-12 py-8 overflow-y-auto"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0, duration: 0.6 }}
            >
              <div className="max-w-7xl w-full mx-auto flex flex-col h-full justify-start sm:justify-center">
                {/* Header */}
                <div className="text-center mb-8 sm:mb-12">
                  <motion.div
                    className="flex items-center justify-center gap-4 mb-6"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                  >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Rocket className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-primary" />
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl text-primary font-heading">
                      What you get
                    </h2>
                  </motion.div>
                  <p className="text-lg sm:text-xl text-muted-foreground">
                    Four core capabilities, all in one workspace
                  </p>
                </div>

                {/* Capabilities Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {capabilities.map((capability, index) => {
                    const Icon = capability.icon;
                    return (
                      <motion.div
                        key={capability.title}
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.1 + index * 0.1, duration: 0.6 }}
                      >
                        <Card className="h-full p-4 sm:p-6 flex flex-col shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                            <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-secondary" />
                          </div>
                          <h3 className="text-lg sm:text-xl font-heading text-primary mb-3">
                            {capability.title}
                          </h3>
                          <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">
                            {capability.description}
                          </p>
                          <Badge
                            className={`w-fit ${
                              capability.badgeVariant === "success"
                                ? "bg-gradient-to-r from-primary to-secondary text-white"
                                : capability.badgeVariant === "beta"
                                ? "bg-secondary text-white"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {capability.badge}
                          </Badge>
                        </Card>
                      </motion.div>
                    );
                  })}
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

                {/* Scroll Hint */}
                <div className="text-center mt-4 sm:mt-6 text-muted-foreground text-xs sm:text-sm animate-pulse">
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
                        idx === 1
                          ? "w-6 sm:w-8 bg-primary"
                          : "w-1.5 sm:w-2 bg-primary/30"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Panel 3: Pilot */}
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
                        Start with a scoped <span className="text-accent">pilot.</span>
                      </h2>
                    </div>

                    <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                      Bring a live deal or a proof dataset. We configure a lane and ship outputs fast.
                    </p>
                  </div>

                  {/* Pilot Process Cards */}
                  <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
                    <Card className="p-4 sm:p-6 space-y-4 text-left shadow-elegant hover:shadow-hover transition-smooth">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-heading text-lg sm:text-xl">
                        1
                      </div>
                      <h3 className="text-lg sm:text-xl font-heading text-primary">Define Scope</h3>
                      <p className="text-sm text-muted-foreground">
                        Choose a live deal or representative dataset. We work with your team to define clear success criteria.
                      </p>
                    </Card>

                    <Card className="p-4 sm:p-6 space-y-4 text-left border-2 border-secondary shadow-hover">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-heading text-lg sm:text-xl">
                        2
                      </div>
                      <h3 className="text-lg sm:text-xl font-heading text-primary">Configure & Launch</h3>
                      <p className="text-sm text-muted-foreground">
                        Our team sets up your workspace, configures workflows, and trains your analysts in under 2 weeks.
                      </p>
                    </Card>

                    <Card className="p-4 sm:p-6 space-y-4 text-left shadow-elegant hover:shadow-hover transition-smooth">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-heading text-lg sm:text-xl">
                        3
                      </div>
                      <h3 className="text-lg sm:text-xl font-heading text-primary">Deliver Results</h3>
                      <p className="text-sm text-muted-foreground">
                        Get board-ready outputs and measure impact. Expand to additional deal teams based on proven results.
                      </p>
                    </Card>
                  </div>

                  <p className="text-center text-muted-foreground text-sm sm:text-base pt-4">
                    Most pilots show measurable impact within 30 days
                  </p>
                </div>

                {/* Page Indicators */}
                <div className="flex items-center justify-center gap-2 mt-8 sm:mt-12">
                  {sections.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 sm:h-2 rounded-full transition-all ${
                        idx === 2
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
