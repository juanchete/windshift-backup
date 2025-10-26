import { useRef, useState, useCallback } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArrows } from "@/components/ScrollArrows";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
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
  {
    id: "command-center",
    title: "Project Command Center",
    subtitle: "Secure Collaboration with Complete Oversight",
    icon: Shield,
  },
];

export default function Platform() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);
  const [currentPanel, setCurrentPanel] = useState(0);

  const totalPanels = platformSections.length;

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
                      className="flex-shrink-0 w-screen h-screen overflow-hidden"
                    >
                      <div className="max-w-6xl w-full mx-auto flex flex-col px-3 sm:px-6 md:px-12 py-2 sm:py-4 md:py-8 h-full justify-center">
                        {/* Section Header */}
                        <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 mb-2 sm:mb-4 md:mb-6">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <SectionIcon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-primary" />
                          </div>
                          <div className="text-center">
                            <h2 className="text-base sm:text-xl md:text-2xl lg:text-4xl xl:text-5xl text-primary font-heading leading-tight">
                              {section.title}
                            </h2>
                            {section.subtitle && (
                              <p className="text-[10px] sm:text-xs md:text-sm lg:text-base xl:text-lg text-muted-foreground mt-0.5 sm:mt-1 md:mt-2 leading-tight">
                                {section.subtitle}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Section Content */}
                        {section.id === "architecture" && (
                          <div className="space-y-6 sm:space-y-8">
                            <ArchitectureDiagram />
                          </div>
                        )}

                        {section.id === "exchange" && (
                          <div className="space-y-6 sm:space-y-8">
                            <div className="grid md:grid-cols-2 gap-6">
                              {/* External Vendors */}
                              <Card className="p-6 space-y-4 shadow-elegant hover:shadow-hover transition-smooth">
                                <div className="flex items-center justify-between">
                                  <h3 className="text-xl font-heading text-primary">External Vendors</h3>
                                  <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30">
                                    Preview
                                  </Badge>
                                </div>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Experts, data, tools and services in one flow</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Compare providers, schedule calls, route insights</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Metric: Days shaved off sourcing <span className="text-xs">(pilot workflows)</span></span>
                                  </li>
                                </ul>
                                <p className="text-xs italic text-muted-foreground">
                                  Streamline the fragmented vendor landscape with transparent pricing and seamless coordination. Preview demonstrates expert network integration and campaign management workflows.
                                </p>
                              </Card>

                              {/* WindShift Data */}
                              <Card className="p-6 space-y-4 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant hover:shadow-hover transition-smooth">
                                <div className="flex items-center justify-between">
                                  <h3 className="text-xl font-heading text-primary">WindShift Data</h3>
                                  <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                                    ✓ Available Now
                                  </Badge>
                                </div>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Proprietary aviation and supply-chain datasets</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Conversational analytics - chat with databases</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Metric: Minutes, not hours for data queries <span className="text-xs">(conversational analytics)</span></span>
                                  </li>
                                </ul>
                                <p className="text-xs italic text-muted-foreground">
                                  First-party datasets powered by conversational AI, with framework designed for multi-dataset expansion
                                </p>
                              </Card>
                            </div>
                          </div>
                        )}

                        {section.id === "workspace" && (
                          <div className="space-y-2">
                            {/* Level 1: Orchestration Layer */}
                            <Card className="p-2 space-y-1 shadow-elegant">
                              <h3 className="text-base font-heading text-primary">Level 1 - Orchestration Layer</h3>
                              <p className="text-xs text-muted-foreground">Plan, route, and verify work</p>
                              <div className="grid md:grid-cols-3 gap-1.5">
                                <div className="space-y-0.5">
                                  <h4 className="text-xs font-semibold text-primary">Conductor</h4>
                                  <p className="text-xs text-muted-foreground leading-tight">Coordinates agent teams</p>
                                </div>
                                <div className="space-y-0.5">
                                  <h4 className="text-xs font-semibold text-primary">Arbiter</h4>
                                  <p className="text-xs text-muted-foreground leading-tight">Quality control</p>
                                </div>
                                <div className="space-y-0.5">
                                  <h4 className="text-xs font-semibold text-primary">Archivist</h4>
                                  <p className="text-xs text-muted-foreground leading-tight">Knowledge base lineage</p>
                                </div>
                              </div>
                              <p className="text-xs italic text-muted-foreground leading-tight">
                                Humans set objectives and constraints; the orchestrator coordinates agent runs and toolchains, applies QA checks, and records lineage to the Knowledge Base.
                              </p>
                            </Card>

                            {/* Level 2: Agent Teams */}
                            <Card className="p-2 space-y-1 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant">
                              <div className="flex items-center justify-between gap-2">
                                <h3 className="text-base font-heading text-primary">Level 2 - Agent Teams</h3>
                                <Badge className="bg-gradient-to-r from-primary to-secondary text-white text-xs px-2 py-0.5">
                                  Profiler Available
                                </Badge>
                              </div>
                              <div className="text-center">
                                <p className="text-base font-bold text-primary leading-none">Same-day</p>
                                <p className="text-xs text-muted-foreground">first drafts for competitive profiles</p>
                              </div>
                              <div className="grid grid-cols-3 gap-1.5">
                                <div className="p-1.5 bg-white rounded shadow-sm">
                                  <h4 className="text-xs font-semibold text-primary">Rainmaker</h4>
                                  <p className="text-xs text-muted-foreground leading-tight">Lead generation</p>
                                </div>
                                <div className="p-1.5 bg-white rounded shadow-sm">
                                  <h4 className="text-xs font-semibold text-primary">Surveyor</h4>
                                  <p className="text-xs text-muted-foreground leading-tight">Market modeling</p>
                                </div>
                                <div className="p-1.5 bg-gradient-to-br from-secondary/20 to-accent/20 rounded shadow-sm border border-secondary">
                                  <h4 className="text-xs font-semibold text-primary">Profiler ✓</h4>
                                  <p className="text-xs text-muted-foreground leading-tight">Competitive profiling</p>
                                </div>
                                <div className="p-1.5 bg-white rounded shadow-sm">
                                  <h4 className="text-xs font-semibold text-primary">Sounder</h4>
                                  <p className="text-xs text-muted-foreground leading-tight">Voice-of-customer</p>
                                </div>
                                <div className="p-1.5 bg-white rounded shadow-sm">
                                  <h4 className="text-xs font-semibold text-primary">Oracle</h4>
                                  <p className="text-xs text-muted-foreground leading-tight">Financial forecasting</p>
                                </div>
                                <div className="p-1.5 bg-white rounded shadow-sm">
                                  <h4 className="text-xs font-semibold text-primary">Alchemist</h4>
                                  <p className="text-xs text-muted-foreground leading-tight">Synergies & value</p>
                                </div>
                              </div>
                              <p className="text-xs italic text-muted-foreground leading-tight">
                                Specialized agents aligned with diligence deliverables. All read from and write to the Knowledge Base. Competitive Profiler available at launch.
                              </p>
                            </Card>

                            {/* Level 3: Domain-Specific Tools */}
                            <Card className="p-2 space-y-1 shadow-elegant">
                              <div className="flex items-center justify-between gap-2">
                                <h3 className="text-base font-heading text-primary">Level 3 - Domain-Specific Tools</h3>
                                <Badge className="bg-gradient-to-r from-primary to-secondary text-white text-xs px-2 py-0.5">
                                  Deep Research
                                </Badge>
                              </div>
                              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-1.5">
                                <div className="p-1 bg-gray-50 rounded text-center text-xs">Web-Scraping</div>
                                <div className="p-1 bg-gradient-to-br from-secondary/20 to-accent/20 rounded text-center text-xs border border-secondary font-semibold">
                                  Deep Research ✓
                                </div>
                                <div className="p-1 bg-gray-50 rounded text-center text-xs">Custom Search</div>
                                <div className="p-1 bg-gray-50 rounded text-center text-xs">Survey</div>
                                <div className="p-1 bg-gray-50 rounded text-center text-xs">XLS Generator</div>
                                <div className="p-1 bg-gray-50 rounded text-center text-xs">Contract Analysis</div>
                                <div className="p-1 bg-gray-50 rounded text-center text-xs">Data Processing</div>
                                <div className="p-1 bg-gray-50 rounded text-center text-xs">Benchmarking</div>
                                <div className="p-1 bg-gray-50 rounded text-center text-xs">Visualization</div>
                                <div className="p-1 bg-gray-50 rounded text-center text-xs">PPT Generator</div>
                              </div>
                              <p className="text-xs italic text-muted-foreground leading-tight">
                                Professional utilities for research, analysis, and deliverable creation. Tools can be used by humans or chained by agents with strict citation output.
                              </p>
                            </Card>
                          </div>
                        )}

                        {section.id === "knowledge-base" && (
                          <div className="space-y-6 sm:space-y-8">
                            <div className="grid md:grid-cols-2 gap-6">
                              {/* Custom Knowledge Graph */}
                              <Card className="p-6 space-y-4 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-xl font-heading text-primary">Custom Knowledge Graph</h3>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Facts point back to source documents with full lineage</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Graph RAG architecture enables querying across full context</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Metric: 60-80% faster answering questions from prior work <span className="text-xs">(pilot data)</span></span>
                                  </li>
                                </ul>
                                <p className="text-xs italic text-muted-foreground">
                                  Knowledge graph expands alongside your analysis. Query the complete analytical journey, not just final deliverables.
                                </p>
                              </Card>

                              {/* Insight Archivist */}
                              <Card className="p-6 space-y-4 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-xl font-heading text-primary">Insight Archivist</h3>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Distills non-proprietary patterns and best practices</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Reusable across future projects</span>
                                  </li>
                                </ul>
                                <p className="text-xs italic text-muted-foreground">
                                  Lessons learned compound over time - frameworks, benchmarks, and best practices become templates for future work
                                </p>
                              </Card>
                            </div>
                          </div>
                        )}

                        {section.id === "document-intelligence" && (
                          <div className="space-y-6 sm:space-y-8">
                            <div className="text-center mb-6">
                              <Badge className="bg-gradient-to-r from-primary to-secondary text-white text-lg px-6 py-2">
                                ✓ All Features Operational at Launch
                              </Badge>
                            </div>

                            <div className="grid md:grid-cols-3 gap-6">
                              {/* Smart Processing */}
                              <Card className="p-6 space-y-4 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-xl font-heading text-primary">Smart Processing</h3>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Vision-enabled pipeline understands complex documents</span>
                                  </li>
                                </ul>
                                <p className="text-xs italic text-muted-foreground">
                                  Layout-aware parsing extracts structured data from CIMs, financials, contracts, and diligence reports. Processes documents for use across Exchange, Workspace, and Knowledge Base.
                                </p>
                              </Card>

                              {/* Collections Management */}
                              <Card className="p-6 space-y-4 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-xl font-heading text-primary">Collections Management</h3>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Organize documents by deal, theme, or chronology</span>
                                  </li>
                                </ul>
                                <p className="text-xs italic text-muted-foreground">
                                  Curate project-specific collections that feed agent workflows. Keep sensitive files secure while enabling efficient collaboration.
                                </p>
                              </Card>

                              {/* Agentic Retrieval */}
                              <Card className="p-6 space-y-4 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-xl font-heading text-primary">Agentic Retrieval</h3>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Query across entire document library instantly</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Metric: Hours → minutes for stakeholder questions <span className="text-xs">(document retrieval)</span></span>
                                  </li>
                                </ul>
                                <p className="text-xs italic text-muted-foreground">
                                  "Needle in a haystack" search across hundreds of thousands of documents with full source traceability. Foundational layer that makes all your documents queryable across the platform.
                                </p>
                              </Card>
                            </div>
                          </div>
                        )}

                        {section.id === "command-center" && (
                          <div className="space-y-6 sm:space-y-8">
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                              <Card className="p-6 space-y-3 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-lg font-heading text-primary">Project Collections</h3>
                                <p className="text-sm text-muted-foreground">
                                  Organize work by deal, team, or theme
                                </p>
                              </Card>

                              <Card className="p-6 space-y-3 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-lg font-heading text-primary">Progress Tracking</h3>
                                <p className="text-sm text-muted-foreground">
                                  Real-time visibility into team and agent activity
                                </p>
                              </Card>

                              <Card className="p-6 space-y-3 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-lg font-heading text-primary">Role-Based Access</h3>
                                <p className="text-sm text-muted-foreground">
                                  Chinese walls between projects, granular permission controls
                                </p>
                              </Card>

                              <Card className="p-6 space-y-3 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-lg font-heading text-primary">Activity Tracking</h3>
                                <p className="text-sm text-muted-foreground">
                                  Auto-logs human and agent activity
                                </p>
                              </Card>
                            </div>
                          </div>
                        )}

                        {/* Page Indicators */}
                        <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
                          {platformSections.map((_, idx) => (
                            <div
                              key={idx}
                              className={`h-1.5 sm:h-2 rounded-full transition-all ${
                                idx === sectionIndex
                                  ? "w-6 sm:w-8 bg-primary"
                                  : "w-1.5 sm:w-2 bg-primary/30"
                              }`}
                            />
                          ))}
                        </div>

                        {/* Scroll Hint */}
                        {sectionIndex === 0 && (
                          <div className="text-center mt-4 sm:mt-6 text-muted-foreground text-xs sm:text-sm animate-pulse">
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
