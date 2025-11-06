import { useRef, useState, useCallback, useEffect } from "react";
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
import { useGSAPHorizontalScroll } from "@/hooks/useGSAPHorizontalScroll";
import { LayerDiagram } from "@/components/LayerDiagram";

interface ICapability {
  icon: React.ComponentType<{className?: string}>;
  title: string;
  description: string;
  badge: string;
  badgeVariant: "available" | "coming-soon" | "preview";
}

const capabilityGroups = [
  {
    groupTitle: "Project Command Center",
    groupIcon: Shield,
    layerId: "command-center" as const,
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
    layerId: "exchange" as const,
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
      {
        icon: Globe,
        title: "Service Integration",
        description: "Connect external tools and services into unified workflows",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
    ],
  },
  {
    groupTitle: "Workspace Capabilities\nOrchestration Layer",
    groupIcon: Workflow,
    layerId: "workspace" as const,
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
      {
        icon: Brain,
        title: "Knowledge Base Integration",
        description: "Records lineage and maintains institutional memory",
        badge: "Coming Soon",
        badgeVariant: "coming-soon" as const,
      },
    ],
  },
  {
    groupTitle: "Workspace Capabilities\nAgent Teams",
    groupIcon: Users,
    layerId: "workspace" as const,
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
    groupTitle: "Workspace Capabilities\nDomain Tools",
    groupIcon: FileText,
    layerId: "workspace" as const,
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
    layerId: "knowledge-base" as const,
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
    groupTitle: "Document Intelligence\nFoundation Layer",
    groupIcon: FileText,
    layerId: "document-intelligence" as const,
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
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);
  const [currentPanel, setCurrentPanel] = useState(0);

  const totalPanels = capabilityGroups.length + 1;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleProgressUpdate = useCallback((progress: number) => {
    const newPanel = Math.round(progress * (totalPanels - 1));
    setCurrentPanel(newPanel);
  }, [totalPanels]);

  useGSAPHorizontalScroll({
    containerRef,
    sectionsRef,
    sectionCount: totalPanels,
    scrollDistance: 4000,
    scrub: 1.5,
    onUpdate: handleProgressUpdate
  });

  const handleNavigate = (direction: "prev" | "next") => {
    if (!containerRef.current) return;

    const targetPanel = direction === "next" ? currentPanel + 1 : currentPanel - 1;
    const scrollAmount = (targetPanel / (totalPanels - 1)) * 4000;

    window.scrollTo({
      top: containerRef.current.offsetTop + scrollAmount,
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
            <div className="text-center max-w-4xl mx-auto space-y-6">
              <h1 className="text-4xl md:text-6xl text-primary-foreground font-heading">
                What You Get
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
                The complete platform for human-AI hybrid intelligence in diligence workflows
              </p>
            </div>
          </div>
        </section>

        {/* Capabilities Horizontal Scroll */}
        <section
          ref={containerRef}
          className="relative min-h-screen bg-white"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: `url(${whatYouGetBackground})` }}
          />

          <ScrollArrows currentIndex={currentPanel} totalCount={totalPanels} variant="light" onNavigate={handleNavigate} />

          <div className="relative z-10 min-h-screen overflow-hidden">
            <div
              ref={sectionsRef}
              className="flex min-h-screen"
            >
              {/* Final Callout Panel - First */}
              <div
                className="flex-shrink-0 w-screen h-screen overflow-hidden"
              >
                  <div className="max-w-3xl w-full mx-auto flex flex-col px-3 sm:px-6 md:px-12 py-2 sm:py-6 md:py-12 h-full justify-center">
                    <Card className="p-3 sm:p-4 md:p-6 bg-gradient-to-br from-primary/5 to-secondary/5 border-secondary/20">
                      <div className="flex flex-col items-center text-center gap-2 sm:gap-3 md:gap-4">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-secondary" />
                        </div>
                        <div className="space-y-1 sm:space-y-1.5 md:space-y-2">
                          <h3 className="text-base sm:text-lg md:text-2xl lg:text-3xl font-heading text-primary leading-tight">
                            Collaboration is visible
                          </h3>
                          <p className="text-muted-foreground text-[10px] sm:text-xs md:text-sm leading-tight">
                            Human reviewers and agents leave a trail. Every approval, every edit, every decision is recorded.
                            Approved outputs automatically land in your Project Knowledge Base, creating institutional memory
                            that compounds over time.
                          </p>
                        </div>
                      </div>
                    </Card>

                    {/* Page Indicator for Callout */}
                    <div className="flex items-center justify-center gap-1 sm:gap-1.5 md:gap-2 mt-1.5 sm:mt-2 md:mt-3">
                      {[{ final: true }, ...capabilityGroups].map((_, idx) => (
                        <div
                          key={idx}
                          className={`h-0.5 sm:h-1 md:h-1.5 rounded-full transition-all ${
                            idx === 0
                              ? "w-3 sm:w-4 md:w-6 bg-primary"
                              : "w-0.5 sm:w-1 md:w-1.5 bg-primary/30"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
              </div>

              {capabilityGroups.map((group, groupIndex) => {
                const GroupIcon = group.groupIcon;
                return (
                  <div
                    key={group.groupTitle}
                    className="flex-shrink-0 w-screen h-screen px-3 sm:px-6 md:px-12 py-4 sm:py-8 md:py-12 flex items-center"
                  >
                      <div className="max-w-6xl w-full mx-auto flex flex-col relative">
                        {/* Layer Diagram - Top Right Corner - Hidden on mobile */}
                        <div className="hidden md:block absolute -top-12 sm:-top-10 md:-top-8 lg:-top-6 right-0 sm:right-2 md:right-4 lg:right-8 z-10">
                          <LayerDiagram highlightedLayer={group.layerId} />
                        </div>

                        {/* Group Header */}
                        <div className="flex flex-col items-center justify-center mb-3 sm:mb-4">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mb-2 sm:mb-3">
                            <GroupIcon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-primary" />
                          </div>
                          <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl text-primary font-heading text-center leading-tight">
                            {group.groupTitle.split('\n').map((line, idx) => (
                              <div key={idx}>
                                {line}
                              </div>
                            ))}
                          </h2>
                        </div>

                        {/* Spacer to maintain consistent alignment across all sections - Only on larger screens */}
                        <div className="hidden md:block md:h-[28px] lg:h-[32px]"></div>

                        {/* Capabilities Grid - Paired Layout */}
                        <div className={`grid gap-2 sm:gap-3 ${
                          group.capabilities.length <= 2 ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto' :
                          group.capabilities.length <= 4 ? 'grid-cols-2 max-w-4xl mx-auto' :
                          group.capabilities.length <= 6 ? 'grid-cols-2 md:grid-cols-3 max-w-5xl mx-auto' :
                          'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl mx-auto'
                        }`}>
                          {group.capabilities.map((capability) => {
                            const Icon = capability.icon;
                            return (
                              <div key={capability.title}>
                                <Card className="h-full p-2 sm:p-3 space-y-1 sm:space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-secondary/10 flex items-center justify-center">
                                    <Icon className="w-3 h-3 sm:w-4 sm:h-4 text-secondary" />
                                  </div>

                                  <h3 className="text-xs sm:text-sm md:text-base font-heading text-primary leading-tight">
                                    {capability.title}
                                  </h3>

                                  <p className="text-muted-foreground text-[10px] sm:text-xs leading-tight">
                                    {capability.description}
                                  </p>

                                  <Badge
                                    className={`w-fit text-[9px] sm:text-xs ${
                                      capability.badgeVariant === "available"
                                        ? "bg-gradient-to-r from-primary to-secondary text-white"
                                        : capability.badgeVariant === "preview"
                                        ? "bg-accent/10 text-accent border border-accent/30"
                                        : "bg-blue-100 text-blue-700 border border-blue-300"
                                    }`}
                                  >
                                    {capability.badge}
                                  </Badge>
                                </Card>
                              </div>
                            );
                          })}
                        </div>

                        {/* Page Indicator */}
                        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-2 sm:mt-3">
                          {[{ final: true }, ...capabilityGroups].map((_, idx) => (
                            <div
                              key={idx}
                              className={`h-1 sm:h-1.5 rounded-full transition-all ${
                                idx === groupIndex + 1
                                  ? "w-4 sm:w-6 bg-primary"
                                  : "w-1 sm:w-1.5 bg-primary/30"
                              }`}
                            />
                          ))}
                        </div>

                        {/* Scroll Hint */}
                        {groupIndex === 0 && (
                          <div className="text-center mt-1.5 sm:mt-2 text-muted-foreground text-[10px] sm:text-xs animate-pulse">
                            <span className="hidden sm:inline">Scroll horizontally →</span>
                            <span className="sm:hidden">Swipe horizontally →</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
