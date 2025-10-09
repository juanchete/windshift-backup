import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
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
              className="text-center max-w-4xl mx-auto space-y-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl text-primary-foreground leading-tight font-heading">
                The Platform
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground">
                A unified workspace for full-scope diligence — from intake to IC-ready outputs
              </p>
            </motion.div>
          </div>
        </section>

        {/* Horizontal Snap Scroll Content */}
        <section ref={ref} className="relative min-h-screen bg-white">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${solutionBackground})` }}
          />

          <ScrollArrows currentIndex={currentPanel} totalCount={platformSections.length} variant="light" onNavigate={handleNavigate} />

          <div className="relative z-10 h-screen">
            <div
              ref={scrollContainerRef}
              className="h-full overflow-x-auto overflow-y-hidden scrollbar-hide snap-x snap-mandatory"
            >
              <div className="flex h-full">
                {platformSections.map((section, sectionIndex) => {
                  const SectionIcon = section.icon;

                  return (
                    <motion.div
                      key={section.id}
                      className="flex-shrink-0 w-screen h-full snap-center snap-always px-4 sm:px-6 md:px-12 py-12 sm:py-8 overflow-y-auto"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: sectionIndex * 0.1, duration: 0.6 }}
                    >
                      <div className="max-w-6xl w-full mx-auto flex flex-col min-h-full justify-center">
                        {/* Section Header */}
                        <div className="flex items-center justify-center gap-4 mb-6 sm:mb-8 mt-4">
                          <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <SectionIcon className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-primary" />
                          </div>
                          <div className="text-center">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary font-heading">
                              {section.title}
                            </h2>
                            {section.subtitle && (
                              <p className="text-base sm:text-lg text-muted-foreground mt-2">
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
                                  <Badge variant="outline" className="bg-purple-100 text-purple-700 border-purple-300">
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
                          <div className="space-y-8">
                            {/* Level 1: Orchestration Layer */}
                            <Card className="p-6 space-y-4 shadow-elegant">
                              <h3 className="text-2xl font-heading text-primary">Level 1 - Orchestration Layer</h3>
                              <p className="text-muted-foreground">Plan, route, and verify work</p>
                              <div className="grid md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                  <h4 className="font-semibold text-primary">Conductor</h4>
                                  <p className="text-sm text-muted-foreground">Coordinates agent teams</p>
                                </div>
                                <div className="space-y-2">
                                  <h4 className="font-semibold text-primary">Arbiter</h4>
                                  <p className="text-sm text-muted-foreground">Quality control</p>
                                </div>
                                <div className="space-y-2">
                                  <h4 className="font-semibold text-primary">Archivist</h4>
                                  <p className="text-sm text-muted-foreground">Knowledge base lineage</p>
                                </div>
                              </div>
                              <p className="text-xs italic text-muted-foreground">
                                Humans set objectives and constraints; the orchestrator coordinates agent runs and toolchains, applies QA checks, and records lineage to the Knowledge Base.
                              </p>
                            </Card>

                            {/* Level 2: Agent Teams */}
                            <Card className="p-6 space-y-4 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant">
                              <div className="flex items-center justify-between">
                                <h3 className="text-2xl font-heading text-primary">Level 2 - Agent Teams</h3>
                                <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                                  Profiler Available Now
                                </Badge>
                              </div>
                              <p className="text-muted-foreground">Specialized diligence agents</p>
                              <div className="text-center mb-4">
                                <p className="text-3xl font-bold text-primary">Same-day</p>
                                <p className="text-sm text-muted-foreground">first drafts for competitive profiles <span className="text-xs">(aerospace pilot)</span></p>
                              </div>
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                <div className="p-3 bg-white rounded-lg shadow-sm">
                                  <h4 className="text-sm font-semibold text-primary">Rainmaker</h4>
                                  <p className="text-xs text-muted-foreground">Lead generation, proposals</p>
                                </div>
                                <div className="p-3 bg-white rounded-lg shadow-sm">
                                  <h4 className="text-sm font-semibold text-primary">Surveyor</h4>
                                  <p className="text-xs text-muted-foreground">Market modeling</p>
                                </div>
                                <div className="p-3 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-lg shadow-sm border-2 border-secondary">
                                  <h4 className="text-sm font-semibold text-primary">Profiler ✓</h4>
                                  <p className="text-xs text-muted-foreground">Competitive profiling</p>
                                </div>
                                <div className="p-3 bg-white rounded-lg shadow-sm">
                                  <h4 className="text-sm font-semibold text-primary">Sounder</h4>
                                  <p className="text-xs text-muted-foreground">Voice-of-customer</p>
                                </div>
                                <div className="p-3 bg-white rounded-lg shadow-sm">
                                  <h4 className="text-sm font-semibold text-primary">Oracle</h4>
                                  <p className="text-xs text-muted-foreground">Financial forecasting</p>
                                </div>
                                <div className="p-3 bg-white rounded-lg shadow-sm">
                                  <h4 className="text-sm font-semibold text-primary">Alchemist</h4>
                                  <p className="text-xs text-muted-foreground">Synergies & value creation</p>
                                </div>
                              </div>
                              <p className="text-xs italic text-muted-foreground">
                                Specialized agents aligned with diligence deliverables: market mapping, competitive profiling, financial forecasting, voice-of-customer research, etc. All read from and write to the Knowledge Base. Competitive Profiler available at launch; additional agents coming soon.
                              </p>
                            </Card>

                            {/* Level 3: Domain-Specific Tools */}
                            <Card className="p-6 space-y-4 shadow-elegant">
                              <div className="flex items-center justify-between">
                                <h3 className="text-2xl font-heading text-primary">Level 3 - Domain-Specific Tools</h3>
                                <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                                  Deep Research Available Now
                                </Badge>
                              </div>
                              <p className="text-muted-foreground">Professional-grade utilities</p>
                              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                <div className="p-2 bg-gray-50 rounded text-center text-sm">Web-Scraping</div>
                                <div className="p-2 bg-gradient-to-br from-secondary/20 to-accent/20 rounded text-center text-sm border-2 border-secondary font-semibold">
                                  Agentic Deep Research ✓
                                </div>
                                <div className="p-2 bg-gray-50 rounded text-center text-sm">Custom Search</div>
                                <div className="p-2 bg-gray-50 rounded text-center text-sm">Survey</div>
                                <div className="p-2 bg-gray-50 rounded text-center text-sm">XLS Generator</div>
                                <div className="p-2 bg-gray-50 rounded text-center text-sm">Contract Analysis</div>
                                <div className="p-2 bg-gray-50 rounded text-center text-sm">Data Processing</div>
                                <div className="p-2 bg-gray-50 rounded text-center text-sm">Benchmarking</div>
                                <div className="p-2 bg-gray-50 rounded text-center text-sm">Data Visualization</div>
                                <div className="p-2 bg-gray-50 rounded text-center text-sm">PPT Generator</div>
                                <div className="p-2 bg-gray-50 rounded text-center text-sm">Think-Cell Integration</div>
                              </div>
                              <p className="text-xs italic text-muted-foreground">
                                Professional utilities for research, analysis, and deliverable creation. Tools can be used by humans or chained by agents with strict citation output. Agentic Deep Research operational at launch, customized for aerospace diligence. Toolkit expands based on user feedback and emerging use cases.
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
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
