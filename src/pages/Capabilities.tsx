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
  Brain,
  Workflow,
} from "lucide-react";
import whatYouGetBackground from "@/assets/what-you-get-background.png";
import heroSailBackground from "@/assets/hero-sail-background.png";
import { ParticleSystem } from "@/components/ParticleSystem";

interface ICapability {
  icon: React.ComponentType<{className?: string}>;
  title: string;
  description: string;
  badge: string;
  badgeVariant: "available" | "coming-soon" | "preview";
}

const capabilityGroups = [
  {
    groupTitle: "Project Command Center (Top Layer)",
    groupIcon: Shield,
    capabilities: [
      {
        icon: Database,
        title: "Project Collections",
        description: "Organize work by deal, team, or theme",
        badge: "✓ Available Now",
        badgeVariant: "available" as const,
      },
      {
        icon: CheckCircle2,
        title: "Progress Tracking",
        description: "Real-time visibility into team and agent activity",
        badge: "✓ Available Now",
        badgeVariant: "available" as const,
      },
      {
        icon: Users,
        title: "Teams & Access Control",
        description: "Role-based permissions with Chinese walls between projects",
        badge: "✓ Available Now",
        badgeVariant: "available" as const,
      },
      {
        icon: CheckCircle2,
        title: "Activity Logging",
        description: "Auto-tracks human and agent activity",
        badge: "✓ Available Now",
        badgeVariant: "available" as const,
      },
    ],
  },
  {
    groupTitle: "Exchange Capabilities",
    groupIcon: Globe,
    capabilities: [
      {
        icon: Users,
        title: "External Vendor Access",
        description: "Expert network integration and campaign management workflows",
        badge: "Preview",
        badgeVariant: "preview" as const,
      },
      {
        icon: Database,
        title: "WindShift Proprietary Data",
        description: "Aviation datasets with conversational analytics",
        badge: "✓ Available Now - Aviation",
        badgeVariant: "available" as const,
      },
      {
        icon: Search,
        title: "Conversational Analytics",
        description: "Chat with massive databases, get answers, download data",
        badge: "✓ Available Now",
        badgeVariant: "available" as const,
      },
    ],
  },
  {
    groupTitle: "Workspace Capabilities - Orchestration Layer",
    groupIcon: Workflow,
    capabilities: [
      {
        icon: CheckCircle2,
        title: "Activity Tracking",
        description: "Auto-tracks human and agent activity in real-time",
        badge: "✓ Available Now",
        badgeVariant: "available" as const,
      },
      {
        icon: Workflow,
        title: "Agent Coordination",
        description: "Coordinates agent runs and toolchains, applies QA checks",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
      {
        icon: Database,
        title: "Quality Assurance Gates",
        description: "Ensures internal consistency and applies validation checks",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
    ],
  },
  {
    groupTitle: "Workspace Capabilities - Agent Teams",
    groupIcon: Users,
    capabilities: [
      {
        icon: Users,
        title: "Competitive Profiler",
        description: "Automated competitive profiling with same-day first drafts",
        badge: "✓ Available Now - Aerospace",
        badgeVariant: "available" as const,
      },
      {
        icon: TrendingUp,
        title: "Rainmaker",
        description: "Lead generation and business development proposals",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
      {
        icon: BarChart3,
        title: "Surveyor",
        description: "Market modeling and landscape analysis",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
      {
        icon: Users,
        title: "Sounder",
        description: "Industry stakeholder insights and voice-of-customer research",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
      {
        icon: TrendingUp,
        title: "Oracle",
        description: "Company financial forecasting and scenario planning",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
      {
        icon: Brain,
        title: "Alchemist",
        description: "Synergies and value creation opportunities",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
    ],
  },
  {
    groupTitle: "Workspace Capabilities - Domain Tools",
    groupIcon: FileText,
    capabilities: [
      {
        icon: Search,
        title: "Agentic Deep Research",
        description: "Professional-grade research customized for aerospace diligence",
        badge: "✓ Available Now - Aerospace",
        badgeVariant: "available" as const,
      },
      {
        icon: FileText,
        title: "Contract Analysis",
        description: "Structured extraction from legal documents and agreements",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
      {
        icon: Globe,
        title: "Web-Scraping",
        description: "Automated data collection from online sources",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
      {
        icon: FileText,
        title: "Excel/PPT Generation",
        description: "Board-ready outputs and deliverable creation",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
      {
        icon: Database,
        title: "Data Processing",
        description: "Clean and transform data for analysis",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
      {
        icon: BarChart3,
        title: "Benchmarking",
        description: "Compare metrics and KPIs across datasets",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
      {
        icon: BarChart3,
        title: "Data Visualization",
        description: "Create charts and dashboards",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
      {
        icon: Search,
        title: "Custom Search",
        description: "Advanced search capabilities across data sources",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
    ],
  },
  {
    groupTitle: "Knowledge Base Capabilities",
    groupIcon: Database,
    capabilities: [
      {
        icon: Database,
        title: "Custom Knowledge Graphs",
        description: "Project-scoped knowledge graph with Graph RAG architecture",
        badge: "✓ Operational",
        badgeVariant: "available" as const,
      },
      {
        icon: Search,
        title: "Intelligent Query Interface",
        description: "Query the full context of your research with citations",
        badge: "✓ Operational",
        badgeVariant: "available" as const,
      },
      {
        icon: Brain,
        title: "Insight Archivist",
        description: "Distills reusable patterns and best practices",
        badge: "✓ Operational",
        badgeVariant: "available" as const,
      },
      {
        icon: CheckCircle2,
        title: "Full Lineage Tracking",
        description: "Facts always point back to source documents",
        badge: "✓ Operational",
        badgeVariant: "available" as const,
      },
    ],
  },
  {
    groupTitle: "Document Intelligence (Foundation Layer)",
    groupIcon: FileText,
    capabilities: [
      {
        icon: FileSearch,
        title: "Smart Processing & Extraction",
        description: "Vision-enabled parsing for complex documents, charts, tables",
        badge: "✓ All Features Operational",
        badgeVariant: "available" as const,
      },
      {
        icon: Lock,
        title: "Collections Management",
        description: "Organize documents with sharing and permission controls",
        badge: "✓ All Features Operational",
        badgeVariant: "available" as const,
      },
      {
        icon: Search,
        title: "Agentic Retrieval",
        description: "Query hundreds of thousands of documents with citations",
        badge: "✓ All Features Operational",
        badgeVariant: "available" as const,
      },
      {
        icon: CheckCircle2,
        title: "Citation Tracking",
        description: "Full source traceability across all retrieved information",
        badge: "✓ All Features Operational",
        badgeVariant: "available" as const,
      },
    ],
  },
];

export default function Capabilities() {
  const ref = useRef(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [currentPanel, setCurrentPanel] = useState(0);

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
          <ParticleSystem count={40} />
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
                What You Get
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
                The complete platform for human-AI hybrid intelligence in diligence workflows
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

          <ScrollArrows currentIndex={currentPanel} totalCount={capabilityGroups.length + 1} variant="light" onNavigate={handleNavigate} />

          <div className="relative z-10 h-screen">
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
                                      capability.badgeVariant === "available"
                                        ? "bg-gradient-to-r from-primary to-secondary text-white"
                                        : capability.badgeVariant === "preview"
                                        ? "bg-purple-100 text-purple-700 border border-purple-300"
                                        : "bg-blue-100 text-blue-700 border border-blue-300"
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
