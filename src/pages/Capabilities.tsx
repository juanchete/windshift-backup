import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArrows } from "@/components/ScrollArrows";
import {
  FileText,
  Database,
  BarChart3,
  Users,
  Shield,
  Search,
  FileSearch,
  TrendingUp,
  Globe,
  Lock,
  CheckCircle2,
} from "lucide-react";
import whatYouGetBackground from "@/assets/what-you-get-background.png";
import heroSailBackground from "@/assets/hero-sail-background.png";
import { ParticleSystem } from "@/components/ParticleSystem";

interface ICapability {
  icon: any;
  title: string;
  description: string;
  badge: string;
  badgeVariant: "success" | "beta" | "horizon";
}

const capabilityGroups = [
  {
    groupTitle: "Data & Docs",
    groupIcon: FileText,
    capabilities: [
      {
        icon: FileSearch,
        title: "Adaptive Parsing",
        description: "PDFs, Office files, and images with table/figure extraction and normalization",
        badge: "Available now",
        badgeVariant: "success" as const,
      },
      {
        icon: Search,
        title: "Hybrid Retrieval",
        description: "Vector + structured search with citations for grounded answers",
        badge: "Available now",
        badgeVariant: "success" as const,
      },
      {
        icon: Database,
        title: "Collections & Sharing",
        description: "Organized document collections with progress tracking and team sharing",
        badge: "Available now",
        badgeVariant: "success" as const,
      },
    ],
  },
  {
    groupTitle: "Analysis & Insights",
    groupIcon: BarChart3,
    capabilities: [
      {
        icon: Users,
        title: "Competitive Profiles",
        description: "Scalable profiling with automated ingestion and dynamic research planning",
        badge: "Available now",
        badgeVariant: "success" as const,
      },
      {
        icon: TrendingUp,
        title: "Market Maps",
        description: "Landscape mapping and scenario scaffolds with visual outputs",
        badge: "Private beta",
        badgeVariant: "beta" as const,
      },
      {
        icon: BarChart3,
        title: "Visualizations",
        description: "Dynamic charts, tables, and data-driven insights from multiple sources",
        badge: "Private beta",
        badgeVariant: "beta" as const,
      },
      {
        icon: FileText,
        title: "PPT/XLS Exports",
        description: "Board-ready outputs and memo scaffolds for IC presentations",
        badge: "On the horizon",
        badgeVariant: "horizon" as const,
      },
    ],
  },
  {
    groupTitle: "Expert & Data Network",
    groupIcon: Globe,
    capabilities: [
      {
        icon: Users,
        title: "Expert Sourcing",
        description: "Multi-vendor sourcing, screening, scheduling, and payment workflows",
        badge: "Private beta",
        badgeVariant: "beta" as const,
      },
      {
        icon: FileText,
        title: "Transcript Extraction",
        description: "Automated transcript processing with structured insight extraction",
        badge: "Private beta",
        badgeVariant: "beta" as const,
      },
      {
        icon: Globe,
        title: "Vendor Connectors",
        description: "Direct integrations with data and expert network providers",
        badge: "Private beta",
        badgeVariant: "beta" as const,
      },
    ],
  },
  {
    groupTitle: "Governance & Reporting",
    groupIcon: Shield,
    capabilities: [
      {
        icon: CheckCircle2,
        title: "QA Gates & Approvals",
        description: "Quality checkpoints and role-based approval workflows for every output",
        badge: "Available now",
        badgeVariant: "success" as const,
      },
      {
        icon: Lock,
        title: "Access Control",
        description: "Role-based access, versioning, and redaction capabilities",
        badge: "Available now",
        badgeVariant: "success" as const,
      },
      {
        icon: FileText,
        title: "Audit Logs",
        description: "Complete audit trail of all actions, decisions, and approvals",
        badge: "Available now",
        badgeVariant: "success" as const,
      },
      {
        icon: Shield,
        title: "Data Residency",
        description: "Compliance options for data storage and processing location",
        badge: "On the horizon",
        badgeVariant: "horizon" as const,
      },
    ],
  },
];

export default function Capabilities() {
  const ref = useRef(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [currentPanel, setCurrentPanel] = useState(0);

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
    <>
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative min-h-[50vh] flex items-center bg-primary overflow-hidden">
          {/* Particle System Background */}
          <ParticleSystem count={40} />

          {/* Background image with bright blue sail shapes */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-50"
            style={{ backgroundImage: `url(${heroSailBackground})` }}
          />

          <div className="container mx-auto px-6 py-24 relative z-10">
            <motion.div
              className="text-center max-w-4xl mx-auto space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl text-primary-foreground font-heading">
                Capabilities & Tools
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
                Four core capability groups with availability badges. Built for decisive teams who need speed and rigor.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Capabilities Horizontal Snap Scroll */}
        <section
          ref={ref}
          className="relative min-h-screen bg-white"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: `url(${whatYouGetBackground})` }}
          />

          {/* Scroll Arrows */}
          <ScrollArrows currentIndex={currentPanel} totalCount={capabilityGroups.length + 1} variant="light" onNavigate={handleNavigate} />

          <div className="relative z-10 h-screen">
            {/* Horizontal Snap Scroll Container */}
            <div
              ref={scrollContainerRef}
              className="h-full overflow-x-auto overflow-y-hidden scrollbar-hide snap-x snap-mandatory"
            >
              <div className="flex h-full">
                {capabilityGroups.map((group, groupIndex) => {
                  const GroupIcon = group.groupIcon;
                  return (
                    <motion.div
                      key={group.groupTitle}
                      className="flex-shrink-0 w-screen h-full snap-center snap-always px-4 sm:px-6 md:px-12 py-8 overflow-y-auto"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: groupIndex * 0.1, duration: 0.6 }}
                    >
                      <div className="max-w-6xl w-full mx-auto flex flex-col h-full justify-start sm:justify-center">
                        {/* Group Header */}
                        <div className="flex items-center justify-center gap-4 mb-6 sm:mb-8">
                          <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <GroupIcon className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-primary" />
                          </div>
                          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary font-heading">
                            {group.groupTitle}
                          </h2>
                        </div>

                        {/* Capabilities Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
                          {group.capabilities.map((capability, capIndex) => {
                            const Icon = capability.icon;
                            return (
                              <motion.div
                                key={capability.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{
                                  delay: 0.2 + capIndex * 0.1,
                                  duration: 0.6,
                                }}
                              >
                                <Card className="h-full p-4 sm:p-5 md:p-6 space-y-3 sm:space-y-4 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                  <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                                    <Icon className="w-5 h-5 sm:w-5.5 sm:h-5.5 md:w-6 md:h-6 text-secondary" />
                                  </div>

                                  <h3 className="text-lg sm:text-xl font-heading text-primary">
                                    {capability.title}
                                  </h3>

                                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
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

                        {/* Page Indicator */}
                        <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
                          {capabilityGroups.map((_, idx) => (
                            <div
                              key={idx}
                              className={`h-1.5 sm:h-2 rounded-full transition-all ${
                                idx === groupIndex
                                  ? "w-6 sm:w-8 bg-primary"
                                  : "w-1.5 sm:w-2 bg-primary/30"
                              }`}
                            />
                          ))}
                        </div>

                        {/* Scroll Hint */}
                        {groupIndex === 0 && (
                          <div className="text-center mt-4 sm:mt-6 text-muted-foreground text-xs sm:text-sm animate-pulse">
                            <span className="hidden sm:inline">Scroll horizontally →</span>
                            <span className="sm:hidden">Swipe horizontally →</span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}

                {/* Final Callout Panel */}
                <motion.div
                  className="flex-shrink-0 w-screen h-full snap-center snap-always px-4 sm:px-6 md:px-12 py-8 overflow-y-auto"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <div className="max-w-3xl w-full mx-auto flex flex-col h-full justify-start sm:justify-center">
                    <Card className="p-6 sm:p-8 md:p-10 lg:p-12 bg-gradient-to-br from-primary/5 to-secondary/5 border-secondary/20">
                      <div className="flex flex-col items-center text-center gap-4 sm:gap-6">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-secondary/10 flex items-center justify-center">
                          <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-secondary" />
                        </div>
                        <div className="space-y-3 sm:space-y-4">
                          <h3 className="text-2xl sm:text-3xl md:text-4xl font-heading text-primary">
                            Collaboration is visible
                          </h3>
                          <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed">
                            Human reviewers and agents leave a trail. Every approval, every edit, every decision is recorded.
                            Approved outputs automatically land in your Project Knowledge Base, creating institutional memory
                            that compounds over time.
                          </p>
                        </div>
                      </div>
                    </Card>

                    {/* Page Indicator for Callout */}
                    <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
                      {[...capabilityGroups, { final: true }].map((_, idx) => (
                        <div
                          key={idx}
                          className={`h-1.5 sm:h-2 rounded-full transition-all ${
                            idx === capabilityGroups.length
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
      </main>
      <Footer />
    </>
  );
}
