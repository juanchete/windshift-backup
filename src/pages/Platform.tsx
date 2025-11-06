import { useRef, useState, useCallback, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArrows } from "@/components/ScrollArrows";
import { PlatformDiagram } from "@/components/PlatformDiagram";
import { LayerDiagram } from "@/components/LayerDiagram";
import {
  ArrowRight,
  Users,
  Bot,
  Database,
  FileText,
  BarChart3,
  Shield,
  CheckCircle2,
  Workflow,
  Brain,
  Lock,
  TrendingUp,
  Search,
  Globe,
  Code,
} from "lucide-react";
import solutionBackground from "@/assets/solution-background.png";
import heroSailBackground from "@/assets/hero-sail-background.png";
import { ParticleSystem } from "@/components/ParticleSystem";
import { useGSAPHorizontalScroll } from "@/hooks/useGSAPHorizontalScroll";

const platformSections = [
  {
    id: "architecture",
    title: "How It Works",
    subtitle: "The Architecture",
    icon: Brain,
  },
  {
    id: "command-center",
    title: "Project Command Center",
    subtitle: "Secure Collaboration with Complete Oversight",
    icon: Shield,
  },
  {
    id: "exchange",
    title: "Exchange",
    subtitle: "Gateway for Experts, Data, Tools and Services",
    icon: Globe,
  },
  {
    id: "workspace",
    title: "WindShift Workspace",
    subtitle: "Human-AI Hybrid Intelligence Collaborative Platform",
    icon: Brain,
  },
  {
    id: "knowledge-base",
    title: "Project Knowledge Base",
    subtitle: "Institutional Memory Engine",
    icon: Database,
  },
  {
    id: "document-intelligence",
    title: "Document Intelligence",
    subtitle: "The Foundation Layer - AI That Understands Your Documents",
    icon: FileText,
  },
];

export default function Platform() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);
  const [currentPanel, setCurrentPanel] = useState(0);

  const totalPanels = platformSections.length;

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
            <div className="text-center max-w-4xl mx-auto space-y-8">
              <h1 className="text-4xl md:text-6xl text-primary-foreground leading-tight font-heading">
                The Platform
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground">
                A unified workspace for full-scope diligence — from intake to IC-ready outputs
              </p>
            </div>
          </div>
        </section>

        {/* Horizontal Scroll Content */}
        <section ref={containerRef} className="relative min-h-screen bg-white">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${solutionBackground})` }}
          />

          <ScrollArrows currentIndex={currentPanel} totalCount={totalPanels} variant="light" onNavigate={handleNavigate} />

          <div className="relative z-10 min-h-screen overflow-hidden">
            <div
              ref={sectionsRef}
              className="flex min-h-screen"
            >
                {platformSections.map((section, sectionIndex) => {
                  const SectionIcon = section.icon;

                  return (
                    <div
                      key={section.id}
                      className="flex-shrink-0 w-screen h-screen px-3 sm:px-6 md:px-12 py-3 sm:py-6 md:py-12 flex items-center"
                    >
                      <div className="max-w-6xl w-full mx-auto flex flex-col relative">
                        {/* Layer Diagram Indicator - Top Right Corner - Hide for architecture section and mobile */}
                        {section.id !== "architecture" && (
                          <div className="hidden md:block absolute -top-12 sm:-top-10 md:-top-8 lg:-top-6 right-0 sm:right-2 md:right-4 z-10">
                            <LayerDiagram
                              highlightedLayer={
                                section.id === "command-center" ? "command-center" :
                                section.id === "exchange" ? "exchange" :
                                section.id === "workspace" ? "workspace" :
                                section.id === "knowledge-base" ? "knowledge-base" :
                                section.id === "document-intelligence" ? "document-intelligence" :
                                "command-center"
                              }
                            />
                          </div>
                        )}

                        {/* Section Header */}
                        <div className="flex flex-col items-center justify-center mb-3 sm:mb-4">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mb-2 sm:mb-3">
                            <SectionIcon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-primary" />
                          </div>
                          <div className="text-center">
                            <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl text-primary font-heading leading-tight">
                              {section.title}
                            </h2>
                            {section.subtitle && (
                              <p className="text-xs sm:text-sm md:text-base text-muted-foreground mt-1 leading-tight">
                                {section.subtitle}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Section Content */}
                        {section.id === "architecture" && (
                          <div className="space-y-1 sm:space-y-2">
                            <PlatformDiagram />
                          </div>
                        )}

                        {section.id === "exchange" && (
                          <div className="space-y-2 sm:space-y-3">
                            {/* Spacer to match badge height in document-intelligence section - Only on larger screens */}
                            <div className="hidden md:block text-center mb-2 md:h-[28px] lg:h-[32px]"></div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                              {/* External Vendors */}
                              <Card className="p-3 sm:p-4 space-y-2 shadow-elegant hover:shadow-hover transition-smooth">
                                <div className="flex items-center justify-between">
                                  <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">External Vendors</h3>
                                  <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30 text-xs px-1.5 py-0.5">
                                    Preview
                                  </Badge>
                                </div>
                                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Experts, data, tools and services in one flow</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Compare providers, schedule calls, route insights</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Metric: Days shaved off sourcing</span>
                                  </li>
                                </ul>
                                <p className="text-[10px] sm:text-xs italic text-muted-foreground leading-tight">
                                  Streamline vendor landscape with transparent pricing.
                                </p>
                              </Card>

                              {/* WindShift Data */}
                              <Card className="p-3 sm:p-4 space-y-2 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant hover:shadow-hover transition-smooth">
                                <div className="flex items-center justify-between">
                                  <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">WindShift Data</h3>
                                  <Badge className="bg-gradient-to-r from-primary to-secondary text-white text-xs px-1.5 py-0.5">
                                    ✓ Available
                                  </Badge>
                                </div>
                                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Proprietary aviation and supply-chain datasets</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Conversational analytics - chat with databases</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Metric: Minutes for data queries</span>
                                  </li>
                                </ul>
                                <p className="text-[10px] sm:text-xs italic text-muted-foreground leading-tight">
                                  First-party datasets powered by conversational AI
                                </p>
                              </Card>
                            </div>
                          </div>
                        )}

                        {section.id === "workspace" && (
                          <div className="space-y-1.5 sm:space-y-2">
                            {/* Spacer to match badge height in document-intelligence section - Only on larger screens */}
                            <div className="hidden md:block text-center mb-2 md:h-[28px] lg:h-[32px]"></div>

                            {/* Level 1: Orchestration Layer */}
                            <Card className="p-1.5 sm:p-2 space-y-0.5 sm:space-y-1 shadow-elegant">
                              <h3 className="text-xs sm:text-sm md:text-base font-heading text-primary">Level 1 - Orchestration</h3>
                              <p className="text-[10px] sm:text-xs text-muted-foreground">Plan, route, verify</p>
                              <div className="grid grid-cols-3 gap-1 sm:gap-1.5">
                                <div className="space-y-0.5">
                                  <h4 className="text-[10px] sm:text-xs font-semibold text-primary">Conductor</h4>
                                  <p className="text-[9px] sm:text-[10px] text-muted-foreground leading-tight">Coordinates teams</p>
                                </div>
                                <div className="space-y-0.5">
                                  <h4 className="text-[10px] sm:text-xs font-semibold text-primary">Arbiter</h4>
                                  <p className="text-[9px] sm:text-[10px] text-muted-foreground leading-tight">Quality control</p>
                                </div>
                                <div className="space-y-0.5">
                                  <h4 className="text-[10px] sm:text-xs font-semibold text-primary">Archivist</h4>
                                  <p className="text-[9px] sm:text-[10px] text-muted-foreground leading-tight">KB lineage</p>
                                </div>
                              </div>
                              <p className="text-[9px] sm:text-[10px] italic text-muted-foreground leading-tight">
                                Orchestrator coordinates agent runs, applies QA, records lineage.
                              </p>
                            </Card>

                            {/* Level 2: Agent Teams */}
                            <Card className="p-1.5 sm:p-2 space-y-0.5 sm:space-y-1 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant">
                              <div className="flex items-center justify-between gap-1 sm:gap-2">
                                <h3 className="text-xs sm:text-sm md:text-base font-heading text-primary">Level 2 - Agent Teams</h3>
                                <Badge className="bg-gradient-to-r from-primary to-secondary text-white text-[9px] sm:text-xs px-1 sm:px-1.5 py-0.5">
                                  Profiler Available
                                </Badge>
                              </div>
                              <div className="text-center">
                                <p className="text-xs sm:text-sm font-bold text-primary leading-none">Same-day</p>
                                <p className="text-[9px] sm:text-[10px] text-muted-foreground">competitive profiles</p>
                              </div>
                              <div className="grid grid-cols-3 gap-1 sm:gap-1.5">
                                <div className="p-1 sm:p-1.5 bg-white rounded shadow-sm">
                                  <h4 className="text-[9px] sm:text-[10px] font-semibold text-primary">Rainmaker</h4>
                                  <p className="text-[8px] sm:text-[9px] text-muted-foreground leading-tight">Lead gen</p>
                                </div>
                                <div className="p-1 sm:p-1.5 bg-white rounded shadow-sm">
                                  <h4 className="text-[9px] sm:text-[10px] font-semibold text-primary">Surveyor</h4>
                                  <p className="text-[8px] sm:text-[9px] text-muted-foreground leading-tight">Market</p>
                                </div>
                                <div className="p-1 sm:p-1.5 bg-gradient-to-br from-secondary/20 to-accent/20 rounded shadow-sm border border-secondary">
                                  <h4 className="text-[9px] sm:text-[10px] font-semibold text-primary">Profiler ✓</h4>
                                  <p className="text-[8px] sm:text-[9px] text-muted-foreground leading-tight">Profiles</p>
                                </div>
                                <div className="p-1 sm:p-1.5 bg-white rounded shadow-sm">
                                  <h4 className="text-[9px] sm:text-[10px] font-semibold text-primary">Sounder</h4>
                                  <p className="text-[8px] sm:text-[9px] text-muted-foreground leading-tight">Voice</p>
                                </div>
                                <div className="p-1 sm:p-1.5 bg-white rounded shadow-sm">
                                  <h4 className="text-[9px] sm:text-[10px] font-semibold text-primary">Oracle</h4>
                                  <p className="text-[8px] sm:text-[9px] text-muted-foreground leading-tight">Financial</p>
                                </div>
                                <div className="p-1 sm:p-1.5 bg-white rounded shadow-sm">
                                  <h4 className="text-[9px] sm:text-[10px] font-semibold text-primary">Alchemist</h4>
                                  <p className="text-[8px] sm:text-[9px] text-muted-foreground leading-tight">Synergies</p>
                                </div>
                              </div>
                              <p className="text-[9px] sm:text-[10px] italic text-muted-foreground leading-tight">
                                Specialized agents for diligence. Profiler available at launch.
                              </p>
                            </Card>

                            {/* Level 3: Domain-Specific Tools */}
                            <Card className="p-1.5 sm:p-2 space-y-0.5 sm:space-y-1 shadow-elegant">
                              <div className="flex items-center justify-between gap-1 sm:gap-2">
                                <h3 className="text-xs sm:text-sm md:text-base font-heading text-primary">Level 3 - Tools</h3>
                                <Badge className="bg-gradient-to-r from-primary to-secondary text-white text-[9px] sm:text-xs px-1 sm:px-1.5 py-0.5">
                                  Deep Research
                                </Badge>
                              </div>
                              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-0.5 sm:gap-1">
                                <div className="p-0.5 sm:p-1 bg-gray-50 rounded text-center text-[8px] sm:text-[9px]">Web</div>
                                <div className="p-0.5 sm:p-1 bg-gradient-to-br from-secondary/20 to-accent/20 rounded text-center text-[8px] sm:text-[9px] border border-secondary font-semibold">
                                  Research ✓
                                </div>
                                <div className="p-0.5 sm:p-1 bg-gray-50 rounded text-center text-[8px] sm:text-[9px]">Search</div>
                                <div className="p-0.5 sm:p-1 bg-gray-50 rounded text-center text-[8px] sm:text-[9px]">Survey</div>
                                <div className="p-0.5 sm:p-1 bg-gray-50 rounded text-center text-[8px] sm:text-[9px]">XLS</div>
                                <div className="p-0.5 sm:p-1 bg-gray-50 rounded text-center text-[8px] sm:text-[9px]">Contract</div>
                                <div className="p-0.5 sm:p-1 bg-gray-50 rounded text-center text-[8px] sm:text-[9px]">Data</div>
                                <div className="p-0.5 sm:p-1 bg-gray-50 rounded text-center text-[8px] sm:text-[9px]">Bench</div>
                                <div className="p-0.5 sm:p-1 bg-gray-50 rounded text-center text-[8px] sm:text-[9px]">Visual</div>
                                <div className="p-0.5 sm:p-1 bg-gray-50 rounded text-center text-[8px] sm:text-[9px]">PPT</div>
                              </div>
                              <p className="text-[9px] sm:text-[10px] italic text-muted-foreground leading-tight">
                                Professional utilities for research, analysis, deliverables.
                              </p>
                            </Card>
                          </div>
                        )}

                        {section.id === "knowledge-base" && (
                          <div className="space-y-2 sm:space-y-3">
                            {/* Spacer to match badge height in document-intelligence section - Only on larger screens */}
                            <div className="hidden md:block text-center mb-2 md:h-[28px] lg:h-[32px]"></div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                              {/* Custom Knowledge Graph */}
                              <Card className="p-3 sm:p-4 space-y-2 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Custom Knowledge Graph</h3>
                                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Facts point back to source documents with full lineage</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Graph RAG enables querying across full context</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Metric: 60-80% faster answering questions</span>
                                  </li>
                                </ul>
                                <p className="text-[10px] sm:text-xs italic text-muted-foreground leading-tight">
                                  Query the complete analytical journey, not just final deliverables.
                                </p>
                              </Card>

                              {/* Insight Archivist */}
                              <Card className="p-3 sm:p-4 space-y-2 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Insight Archivist</h3>
                                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Distills non-proprietary patterns and best practices</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Reusable across future projects</span>
                                  </li>
                                </ul>
                                <p className="text-[10px] sm:text-xs italic text-muted-foreground leading-tight">
                                  Lessons learned compound - frameworks become templates for future work
                                </p>
                              </Card>
                            </div>
                          </div>
                        )}

                        {section.id === "document-intelligence" && (
                          <div className="space-y-2 sm:space-y-3">
                            <div className="text-center mb-2">
                              <Badge className="bg-gradient-to-r from-primary to-secondary text-white text-xs sm:text-sm px-3 py-1">
                                ✓ All Features Operational at Launch
                              </Badge>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                              {/* Smart Processing */}
                              <Card className="p-3 sm:p-4 space-y-2 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Smart Processing</h3>
                                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Vision-enabled pipeline understands complex documents</span>
                                  </li>
                                </ul>
                                <p className="text-[10px] sm:text-xs italic text-muted-foreground leading-tight">
                                  Layout-aware parsing extracts structured data from CIMs, financials, contracts.
                                </p>
                              </Card>

                              {/* Collections Management */}
                              <Card className="p-3 sm:p-4 space-y-2 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Collections</h3>
                                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Organize documents by deal, theme, or chronology</span>
                                  </li>
                                </ul>
                                <p className="text-[10px] sm:text-xs italic text-muted-foreground leading-tight">
                                  Curate project-specific collections that feed agent workflows.
                                </p>
                              </Card>

                              {/* Agentic Retrieval */}
                              <Card className="p-3 sm:p-4 space-y-2 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Agentic Retrieval</h3>
                                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Query entire library instantly</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Metric: Hours → minutes for questions</span>
                                  </li>
                                </ul>
                                <p className="text-[10px] sm:text-xs italic text-muted-foreground leading-tight">
                                  "Needle in haystack" search with full source traceability.
                                </p>
                              </Card>
                            </div>
                          </div>
                        )}

                        {section.id === "command-center" && (
                          <div className="space-y-2 sm:space-y-3">
                            {/* Spacer to match badge height in document-intelligence section - Only on larger screens */}
                            <div className="hidden md:block text-center mb-2 md:h-[28px] lg:h-[32px]"></div>

                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                              <Card className="p-3 sm:p-4 space-y-1.5 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Project Collections</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground">
                                  Organize work by deal, team, or theme
                                </p>
                              </Card>

                              <Card className="p-3 sm:p-4 space-y-1.5 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Progress Tracking</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground">
                                  Real-time visibility into team and agent activity
                                </p>
                              </Card>

                              <Card className="p-3 sm:p-4 space-y-1.5 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Role-Based Access</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground">
                                  Chinese walls between projects
                                </p>
                              </Card>

                              <Card className="p-3 sm:p-4 space-y-1.5 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Activity Tracking</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground">
                                  Auto-logs human and agent activity
                                </p>
                              </Card>
                            </div>
                          </div>
                        )}

                        {/* Page Indicators */}
                        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                          {platformSections.map((_, idx) => (
                            <div
                              key={idx}
                              className={`h-1 sm:h-1.5 rounded-full transition-all ${
                                idx === sectionIndex
                                  ? "w-4 sm:w-6 bg-primary"
                                  : "w-1 sm:w-1.5 bg-primary/30"
                              }`}
                            />
                          ))}
                        </div>

                        {/* Scroll Hint */}
                        {sectionIndex === 0 && (
                          <div className="text-center mt-2 sm:mt-3 text-muted-foreground text-xs animate-pulse">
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
