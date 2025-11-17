import { useRef, useState, useCallback, useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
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
        description: "Professional-grade research for aerospace diligence",
        badge: "✓ Available Now",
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
        icon: FileText,
        title: "Built for Complex Documents",
        description: "Handles PDFs, Excel models, and pitch decks—even password-protected files",
        badge: "✓ Operational",
        badgeVariant: "available" as const,
      },
      {
        icon: TrendingUp,
        title: "Investment Intelligence",
        description: "Automatically extracts project codenames and target companies from your deal docs",
        badge: "✓ Operational",
        badgeVariant: "available" as const,
      },
      {
        icon: BarChart3,
        title: "Never Miss a Chart",
        description: "AI reads graphs, tables, and diagrams that traditional tools skip over",
        badge: "✓ Operational",
        badgeVariant: "available" as const,
      },
      {
        icon: Lock,
        title: "Bank-Grade Security",
        description: "Password-protected documents with granular sharing controls for sensitive deals",
        badge: "✓ Operational",
        badgeVariant: "available" as const,
      },
      {
        icon: Search,
        title: "Find Anything Instantly",
        description: "Search across thousands of documents with exact citations back to source pages",
        badge: "✓ Operational",
        badgeVariant: "available" as const,
      },
      {
        icon: FileSearch,
        title: "Upload Hundreds, Search in Minutes",
        description: "Parallel processing pipeline handles entire data rooms without breaking a sweat",
        badge: "✓ Operational",
        badgeVariant: "available" as const,
      },
      {
        icon: CheckCircle2,
        title: "Complete Visibility",
        description: "Always know which documents are ready to search and which are still processing",
        badge: "✓ Operational",
        badgeVariant: "available" as const,
      },
      {
        icon: Database,
        title: "Preserves Every Detail",
        description: "Extracts and stores complex tables and images for deep analysis when you need them",
        badge: "✓ Operational",
        badgeVariant: "available" as const,
      },
    ],
  },
];

export default function Capabilities() {
  const location = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);
  const [currentPanel, setCurrentPanel] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollStart, setScrollStart] = useState(0);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' && window.innerWidth < 768);

  const totalPanels = capabilityGroups.length + 1;

  // Detect mobile viewport
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll to top when component mounts or route changes
  // Using useLayoutEffect to run before paint and before GSAP initializes
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    // Also scroll after a brief delay to ensure GSAP has initialized
    const timeoutId = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [location.pathname]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX);
    setScrollStart(window.scrollY);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX;
    const walk = (startX - x) * 2; // Multiply for faster scrolling
    window.scrollTo({ top: scrollStart + walk, behavior: "auto" });
  }, [isDragging, startX, scrollStart]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    setIsDragging(true);
    setStartX(e.touches[0].pageX);
    setScrollStart(window.scrollY);
  };

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging || !containerRef.current) return;
    const x = e.touches[0].pageX;
    const walk = (startX - x) * 4; // Multiply for faster scrolling
    window.scrollTo({ top: scrollStart + walk, behavior: "auto" });
  }, [isDragging, startX, scrollStart]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("touchmove", handleTouchMove);
      document.addEventListener("touchend", handleTouchEnd);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
        document.removeEventListener("touchmove", handleTouchMove);
        document.removeEventListener("touchend", handleTouchEnd);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd]);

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

    // Clamp targetPanel to valid range
    const clampedPanel = Math.max(0, Math.min(targetPanel, totalPanels - 1));

    // Calculate scroll position relative to container
    const scrollDistance = 4000;
    const scrollAmount = (clampedPanel / (totalPanels - 1)) * scrollDistance;

    // Get the container's position from the top of the page
    const containerTop = containerRef.current.getBoundingClientRect().top + window.scrollY;

    // Target scroll is container start position plus the scroll amount within the horizontal section
    const targetScrollTop = containerTop + scrollAmount;

    window.scrollTo({
      top: targetScrollTop,
      behavior: "smooth"
    });
  };

  return (
    <>
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative flex items-center bg-primary overflow-hidden">
          <ParticleSystem count={isMobile ? 15 : 40} />
          <div
            className="absolute inset-0 bg-cover bg-center opacity-50"
            style={{ backgroundImage: `url(${heroSailBackground})` }}
          />

          <div className="container mx-auto px-6 py-4 md:py-6 relative z-10">
            <div className="text-center max-w-4xl mx-auto space-y-3 sm:space-y-4">
              <h1 className="text-3xl md:text-5xl text-primary-foreground font-heading">
                What You Get
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
                The complete platform for human-AI hybrid intelligence in diligence workflows
              </p>

              {/* Collaboration Callout */}
              <div className="pt-4 max-w-3xl mx-auto">
                <Card className="p-3 sm:p-4 md:p-5 bg-white/95 backdrop-blur-md border-white shadow-xl">
                  <div className="flex flex-col items-center text-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-secondary" />
                    </div>
                    <div className="space-y-1.5 sm:space-y-2">
                      <h3 className="text-base sm:text-lg md:text-xl font-heading text-primary leading-tight">
                        Collaboration is visible
                      </h3>
                      <p className="text-muted-foreground text-xs sm:text-sm md:text-base leading-snug max-w-2xl mx-auto">
                        Human reviewers and agents leave a trail. Every approval, every edit, every decision is recorded.
                        Approved outputs automatically land in your Project Knowledge Base, creating institutional memory
                        that compounds over time.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Section with Fixed Diagram */}
        <section
          ref={containerRef}
          className="relative bg-white overflow-hidden"
        >
          {/* Background image - only load on desktop for performance */}
          {!isMobile && (
            <div
              className="absolute inset-0 bg-cover bg-center opacity-30"
              style={{ backgroundImage: `url(${whatYouGetBackground})` }}
            />
          )}

          {/* Layer Diagram at Top - Hidden on mobile, shows once on desktop (not sticky) */}
          <div className="hidden lg:block relative z-20 bg-white py-4">
            <div className="container mx-auto px-6">
              <div className="flex justify-center transition-all duration-300">
                <LayerDiagram highlightedLayer={capabilityGroups[Math.max(0, currentPanel - 1)]?.layerId || "command-center"} />
              </div>
            </div>
            {/* Blurred gradient separator */}
            <div
              className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
              style={{
                background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(229,231,235,0.4) 40%, rgba(229,231,235,0.6) 60%, rgba(255,255,255,0) 100%)',
                filter: 'blur(4px)',
                WebkitFilter: 'blur(4px)'
              }}
            />
          </div>


          <ScrollArrows currentIndex={currentPanel} totalCount={totalPanels} variant="light" onNavigate={handleNavigate} />

          {/* Scrolling Content Section */}
          <div className="relative z-10 overflow-hidden bg-white pt-6 md:pt-0">
            {/* Gradient overlays - simplified on mobile for performance */}
            <div
              className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 md:w-48 lg:w-64 xl:w-80 z-10 pointer-events-none"
              style={{
                background: 'linear-gradient(to right, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 100%)',
              }}
            />
            <div
              className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 md:w-48 lg:w-64 xl:w-80 z-10 pointer-events-none hidden md:block"
              style={{
                backdropFilter: 'blur(6px) saturate(180%)',
                WebkitBackdropFilter: 'blur(6px) saturate(180%)',
              }}
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 md:w-48 lg:w-64 xl:w-80 z-10 pointer-events-none"
              style={{
                background: 'linear-gradient(to left, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 100%)',
              }}
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 md:w-48 lg:w-64 xl:w-80 z-10 pointer-events-none hidden md:block"
              style={{
                backdropFilter: 'blur(6px) saturate(180%)',
                WebkitBackdropFilter: 'blur(6px) saturate(180%)',
              }}
            />

            <div
              ref={sectionsRef}
              className="flex gap-16 sm:gap-20 md:gap-24 lg:gap-32 cursor-grab active:cursor-grabbing select-none"
              style={{
                touchAction: 'none',
                willChange: 'transform',
                transform: 'translateZ(0)',
                backfaceVisibility: 'hidden'
              }}
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
            >
              {/* Starting spacer panel */}
              <div className="flex-shrink-0 w-[10vw] sm:w-[15vw] md:w-[20vw]" />

              {capabilityGroups.map((group, groupIndex) => {
                const GroupIcon = group.groupIcon;
                return (
                  <div
                    key={group.groupTitle}
                    className="flex-shrink-0 w-[70vw] sm:w-[65vw] md:w-[60vw] lg:w-[55vw] min-h-screen px-3 sm:px-6 md:px-12 pt-16 sm:pt-20 md:pt-24 pb-8 sm:pb-12 flex items-start"
                  >
                      <div className="max-w-6xl w-full mx-auto flex flex-col">
                        {/* Group Header */}
                        <div className="flex flex-col items-center justify-center mb-2 sm:mb-3">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mb-1.5 sm:mb-2">
                            <GroupIcon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-primary" />
                          </div>
                          <h2 className="text-base sm:text-xl md:text-2xl text-primary text-center leading-tight">
                            {group.groupTitle.split('\n').map((line, idx) => (
                              <div key={idx} className={idx === 0 ? 'font-heading' : 'text-sm sm:text-base md:text-lg font-normal text-muted-foreground'}>
                                {line}
                              </div>
                            ))}
                          </h2>
                        </div>

                        {/* Capabilities Grid - Paired Layout */}
                        <div className={`grid gap-2 sm:gap-3 md:gap-4 ${
                          group.capabilities.length <= 2 ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto' :
                          group.capabilities.length <= 4 ? 'grid-cols-2 max-w-4xl mx-auto' :
                          group.capabilities.length <= 6 ? 'grid-cols-2 md:grid-cols-3 max-w-5xl mx-auto' :
                          'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl mx-auto'
                        }`}>
                          {group.capabilities.map((capability: ICapability) => {
                            const Icon = capability.icon;
                            return (
                              <div key={capability.title}>
                                <Card className="h-full p-2.5 sm:p-3 space-y-1.5 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                  {/* Icon and Title in same row */}
                                  <div className="flex items-center gap-2">
                                    <div className="w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-md bg-secondary/10 flex items-center justify-center flex-shrink-0">
                                      <Icon className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 text-secondary" />
                                    </div>
                                    <h3 className="text-xs sm:text-sm md:text-base font-heading text-primary leading-tight">
                                      {capability.title}
                                    </h3>
                                  </div>

                                  <p className="text-muted-foreground text-xs sm:text-sm leading-snug">
                                    {capability.description}
                                  </p>

                                  <Badge
                                    className={`w-fit text-[10px] sm:text-xs px-2 py-0.5 ${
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

                        {/* Page Indicator and Scroll Hint - moved to bottom */}
                        <div className="mt-auto pt-4 sm:pt-6">
                          <div className="text-center mb-2 text-muted-foreground text-xs sm:text-sm">
                            <span className="hidden sm:inline">← Scroll to explore →</span>
                            <span className="sm:hidden">← Swipe to explore →</span>
                          </div>
                          <div className="flex items-center justify-center gap-1.5 sm:gap-2">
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
                        </div>
                      </div>
                    </div>
                  );
                })}

              {/* Ending spacer panel */}
              <div className="flex-shrink-0 w-[10vw] sm:w-[15vw] md:w-[20vw]" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
