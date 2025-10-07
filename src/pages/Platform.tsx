import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArrows } from "@/components/ScrollArrows";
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

const lifecycleSteps = [
  { name: "Scope", icon: CheckCircle2 },
  { name: "Ingest", icon: ArrowRight },
  { name: "Understand", icon: Database },
  { name: "Analyze", icon: BarChart3 },
  { name: "Validate", icon: Shield },
  { name: "Deliver", icon: FileText },
];

const platformSections = [
  {
    id: "workspace",
    title: "WindShift Workspace",
    icon: Brain,
    description: "Human and AI-Hybrid Intelligence Collaborative Platform",
  },
  {
    id: "orchestration",
    title: "Level 1 - Orchestration Layer",
    icon: Workflow,
    description: "Plan, route, and verify work",
  },
  {
    id: "agents",
    title: "Level 2 - Agent Teams",
    icon: Users,
    description: "Specialized diligence agents",
  },
  {
    id: "tools",
    title: "Level 3 - Domain-Specific Tools",
    icon: Database,
    description: "Professional-grade utilities",
  },
  {
    id: "collections",
    title: "Collections Management",
    icon: Lock,
    description: "Project and team management enabler",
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
          {/* Particle System Background */}
          <ParticleSystem count={40} />

          {/* Background image with bright blue sail shapes */}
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
                          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary font-heading">
                            {section.title}
                          </h2>
                        </div>

                        <p className="text-base sm:text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-6 sm:mb-8">
                          {section.description}
                        </p>

                        {/* Section Content */}
                        {section.id === "workspace" && (
                          <div className="space-y-6 sm:space-y-8">
                            <div className="grid md:grid-cols-2 gap-6">
                              <Card className="p-6 space-y-4 shadow-elegant hover:shadow-hover transition-smooth">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Users className="w-5 h-5 text-primary" />
                                  </div>
                                  <h3 className="text-xl font-heading text-primary">Human Team</h3>
                                </div>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Review and approve agent outputs</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Provide strategic direction and context</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Make final decisions on critical insights</span>
                                  </li>
                                </ul>
                              </Card>

                              <Card className="p-6 space-y-4 bg-gradient-to-br from-secondary/5 to-accent/5 shadow-elegant hover:shadow-hover transition-smooth">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                                    <Bot className="w-5 h-5 text-secondary" />
                                  </div>
                                  <h3 className="text-xl font-heading text-primary">AI Agents</h3>
                                </div>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Automate research and analysis</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Generate profiles, maps, and scenarios</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Surface insights from knowledge base</span>
                                  </li>
                                </ul>
                              </Card>
                            </div>

                            <div className="text-center">
                              <Badge className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1.5">
                                Human + AI Collaboration Platform
                              </Badge>
                            </div>
                          </div>
                        )}

                        {section.id === "orchestration" && (
                          <div className="space-y-6 sm:space-y-8">
                            <div className="text-center space-y-4 mb-8">
                              <h3 className="text-4xl md:text-5xl font-heading text-primary">50-70%</h3>
                              <p className="text-lg text-muted-foreground">faster from question to first draft</p>
                            </div>

                            <div className="grid md:grid-cols-3 gap-4">
                              <Card className="p-6 space-y-3 text-center shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-xl font-heading text-primary">Arbiter</h3>
                                <p className="text-sm text-muted-foreground">Decision support</p>
                              </Card>

                              <Card className="p-6 space-y-3 text-center bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-xl font-heading text-primary">Orchestrator</h3>
                                <p className="text-sm text-muted-foreground">Coordinates all agent teams</p>
                              </Card>

                              <Card className="p-6 space-y-3 text-center shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-xl font-heading text-primary">Archivist</h3>
                                <p className="text-sm text-muted-foreground">Knowledge base</p>
                              </Card>
                            </div>

                            <Card className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant">
                              <p className="text-center text-muted-foreground italic leading-relaxed">
                                Humans set objectives and constraints; the orchestrator coordinates agent runs and toolchains, applies QA checks, and records lineage to the Knowledge Base.
                              </p>
                            </Card>
                          </div>
                        )}

                        {section.id === "agents" && (
                          <div className="space-y-6 sm:space-y-8">
                            <div className="text-center space-y-4 mb-8">
                              <h3 className="text-4xl md:text-5xl font-heading text-primary">Same-day</h3>
                              <p className="text-lg text-muted-foreground">first drafts for profiles and exhibits</p>
                              <Badge className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1.5">
                                Demo: Competitive Profile
                              </Badge>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                              <Card className="p-4 space-y-2 text-center shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-sm font-heading text-primary">Rainmaker</h3>
                                <p className="text-xs text-muted-foreground">Lead generation</p>
                              </Card>

                              <Card className="p-4 space-y-2 text-center shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-sm font-heading text-primary">Surveyor</h3>
                                <p className="text-xs text-muted-foreground">Market modeling</p>
                              </Card>

                              <Card className="p-4 space-y-2 text-center bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-sm font-heading text-primary">Profiler</h3>
                                <p className="text-xs text-muted-foreground">Competitive profiling</p>
                                <Badge className="bg-gradient-to-r from-primary to-secondary text-white text-xs px-2 py-0.5">DEMO</Badge>
                              </Card>

                              <Card className="p-4 space-y-2 text-center shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-sm font-heading text-primary">Oracle</h3>
                                <p className="text-xs text-muted-foreground">Financial Forecasting</p>
                              </Card>

                              <Card className="p-4 space-y-2 text-center shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-sm font-heading text-primary">Sounder</h3>
                                <p className="text-xs text-muted-foreground">Stakeholder insights</p>
                              </Card>

                              <Card className="p-4 space-y-2 text-center shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-sm font-heading text-primary">Value Creator</h3>
                                <p className="text-xs text-muted-foreground">Value opportunities</p>
                              </Card>
                            </div>

                            <Card className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant">
                              <p className="text-center text-muted-foreground italic leading-relaxed">
                                Profiling, market mapping, forecasting, and voice-of-customer experts you can point at raw data and get a first draft in 1-day or less. All read and write to the Knowledge Base.
                              </p>
                            </Card>
                          </div>
                        )}

                        {section.id === "tools" && (
                          <div className="space-y-6 sm:space-y-8">
                            <div className="text-center space-y-4 mb-8">
                              <h3 className="text-4xl md:text-5xl font-heading text-primary">2-4x</h3>
                              <p className="text-lg text-muted-foreground">more exhibits with the same team</p>
                              <Badge className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1.5">
                                Demo: Agentic Deep Research
                              </Badge>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
                              <Card className="p-5 space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-base font-heading text-primary">Web-Scraping</h3>
                                <p className="text-sm text-muted-foreground">Extract data from websites</p>
                              </Card>

                              <Card className="p-5 space-y-2 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-base font-heading text-primary">Agentic Deep Research</h3>
                                <p className="text-sm text-muted-foreground">Comprehensive research and analysis</p>
                                <Badge className="bg-gradient-to-r from-primary to-secondary text-white text-xs px-2 py-0.5 mt-2">DEMO</Badge>
                              </Card>

                              <Card className="p-5 space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-base font-heading text-primary">Custom Search</h3>
                                <p className="text-sm text-muted-foreground">Advanced search capabilities</p>
                              </Card>

                              <Card className="p-5 space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-base font-heading text-primary">Survey</h3>
                                <p className="text-sm text-muted-foreground">Data collection and surveys</p>
                              </Card>

                              <Card className="p-5 space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-base font-heading text-primary">XLS Generator</h3>
                                <p className="text-sm text-muted-foreground">Excel model creation</p>
                              </Card>

                              <Card className="p-5 space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-base font-heading text-primary">Contract Analysis</h3>
                                <p className="text-sm text-muted-foreground">Review and analyze contracts</p>
                              </Card>

                              <Card className="p-5 space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-base font-heading text-primary">Data Processing</h3>
                                <p className="text-sm text-muted-foreground">Clean and transform data</p>
                              </Card>

                              <Card className="p-5 space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-base font-heading text-primary">Benchmarking</h3>
                                <p className="text-sm text-muted-foreground">Compare metrics and KPIs</p>
                              </Card>

                              <Card className="p-5 space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-base font-heading text-primary">Visualization</h3>
                                <p className="text-sm text-muted-foreground">Create charts and dashboards</p>
                              </Card>

                              <Card className="p-5 space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-base font-heading text-primary">PPT Generator</h3>
                                <p className="text-sm text-muted-foreground">Create presentations</p>
                              </Card>

                              <Card className="p-5 space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-base font-heading text-primary">Think-Cell</h3>
                                <p className="text-sm text-muted-foreground">Professional slide creation</p>
                              </Card>
                            </div>

                            <Card className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant">
                              <p className="text-center text-muted-foreground italic leading-relaxed">
                                Deep Research, Contract Analysis, Web-Scraping, Excel/PPT generators and more. Tools can be used by humans or chained by agents with strict citation output.
                              </p>
                            </Card>
                          </div>
                        )}

                        {section.id === "collections" && (
                          <div className="space-y-6 sm:space-y-8">
                            <div className="grid md:grid-cols-3 gap-6">
                              <Card className="p-6 space-y-3 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <Database className="w-10 h-10 text-secondary" />
                                <h3 className="text-xl font-heading text-primary">Project Collections</h3>
                                <p className="text-sm text-muted-foreground">
                                  Curate personalized collections that represent projects and elapsed work
                                </p>
                              </Card>

                              <Card className="p-6 space-y-3 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <CheckCircle2 className="w-10 h-10 text-secondary" />
                                <h3 className="text-xl font-heading text-primary">Progress Tracking</h3>
                                <p className="text-sm text-muted-foreground">
                                  Organize progress, facilitate follow-up questions
                                </p>
                              </Card>

                              <Card className="p-6 space-y-3 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <Brain className="w-10 h-10 text-secondary" />
                                <h3 className="text-xl font-heading text-primary">Institutional Memory</h3>
                                <p className="text-sm text-muted-foreground">
                                  Ensure knowledge compounds over time across teams and deals
                                </p>
                              </Card>
                            </div>

                            <Card className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant">
                              <p className="text-center text-muted-foreground italic leading-relaxed">
                                Curate permissioned collections that feed agent runs and analyses in one click. Keeps sensitive files secure while organizing progress and enabling follow-up questions.
                              </p>
                            </Card>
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
