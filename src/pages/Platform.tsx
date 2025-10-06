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
    id: "lifecycle",
    title: "Diligence Lifecycle",
    icon: Workflow,
    description: "A structured workflow that guides every deal from intake to IC-ready outputs",
  },
  {
    id: "collaboration",
    title: "Team × Agent Collaboration",
    icon: Users,
    description: "Humans and agents work together. Handoffs are visible. Approvals are explicit.",
  },
  {
    id: "knowledge",
    title: "Project Knowledge Base",
    icon: Brain,
    description: "Your institutional memory. Work compounds. Ask questions and get cited answers fast.",
  },
  {
    id: "data",
    title: "Data & Docs",
    icon: FileText,
    description: "Investment-grade document intelligence with parsing, tables/figures extraction, and grounded retrieval",
  },
  {
    id: "analysis",
    title: "Analysis & Insights",
    icon: BarChart3,
    description: "Scalable competitive intelligence with profiles, maps, scenarios, and IC-ready exports",
  },
  {
    id: "governance",
    title: "Governance & Reporting",
    icon: Lock,
    description: "Built-in quality control with guardrails, approvals, and audit-ready artifacts",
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
                      className="flex-shrink-0 w-screen h-full snap-center snap-always px-4 sm:px-6 md:px-12 py-8 overflow-y-auto"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: sectionIndex * 0.1, duration: 0.6 }}
                    >
                      <div className="max-w-6xl w-full mx-auto flex flex-col h-full justify-start sm:justify-center">
                        {/* Section Header */}
                        <div className="flex items-center justify-center gap-4 mb-6 sm:mb-8">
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
                        {section.id === "lifecycle" && (
                          <div className="space-y-6 sm:space-y-8">
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                              {lifecycleSteps.map((step, index) => {
                                const Icon = step.icon;
                                return (
                                  <motion.div
                                    key={step.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                                  >
                                    <Card className="p-4 text-center space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                      <div className="w-10 h-10 mx-auto rounded-full bg-secondary/10 flex items-center justify-center">
                                        <Icon className="w-5 h-5 text-secondary" />
                                      </div>
                                      <h3 className="font-heading text-sm text-primary">{step.name}</h3>
                                    </Card>
                                  </motion.div>
                                );
                              })}
                            </div>
                            <p className="text-muted-foreground text-center max-w-2xl mx-auto">
                              Every step writes into your Project Knowledge Base, creating a living record of your diligence work
                            </p>
                          </div>
                        )}

                        {section.id === "collaboration" && (
                          <div className="space-y-6">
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
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Maintain quality standards and guardrails</span>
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
                                    <span>Automate document processing and analysis</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Generate profiles, maps, and scenarios</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Surface insights from knowledge base</span>
                                  </li>
                                  <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Create draft outputs for human review</span>
                                  </li>
                                </ul>
                              </Card>
                            </div>

                            <div className="text-center">
                              <Badge className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1.5">
                                Every collaboration saves to Knowledge Base
                              </Badge>
                            </div>
                          </div>
                        )}

                        {section.id === "knowledge" && (
                          <div className="space-y-6 sm:space-y-8">
                            <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center">
                              <Database className="w-8 h-8 text-primary" />
                            </div>
                            <div className="grid md:grid-cols-3 gap-4">
                              <Card className="p-5 space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-lg font-heading text-primary">Living Record</h3>
                                <p className="text-sm text-muted-foreground">
                                  Every document, insight, and decision captured automatically
                                </p>
                              </Card>
                              <Card className="p-5 space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-lg font-heading text-primary">Grounded Retrieval</h3>
                                <p className="text-sm text-muted-foreground">
                                  Get answers with citations pointing to source documents
                                </p>
                              </Card>
                              <Card className="p-5 space-y-2 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                                <h3 className="text-lg font-heading text-primary">Reusable Assets</h3>
                                <p className="text-sm text-muted-foreground">
                                  Analysis blocks portable across deals and teams
                                </p>
                              </Card>
                            </div>
                          </div>
                        )}

                        {section.id === "data" && (
                          <div className="grid md:grid-cols-2 gap-6">
                            <Card className="p-6 space-y-3 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                              <FileText className="w-8 h-8 text-secondary" />
                              <h3 className="text-xl font-heading text-primary">Adaptive Parsing</h3>
                              <p className="text-sm text-muted-foreground">
                                Handle PDFs, Office documents, and images. Extract tables and figures with normalization.
                              </p>
                              <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                                Available now
                              </Badge>
                            </Card>

                            <Card className="p-6 space-y-3 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                              <Database className="w-8 h-8 text-secondary" />
                              <h3 className="text-xl font-heading text-primary">Hybrid Retrieval</h3>
                              <p className="text-sm text-muted-foreground">
                                Vector + structured search with citations. Collections, sharing, and progress tracking.
                              </p>
                              <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                                Available now
                              </Badge>
                            </Card>
                          </div>
                        )}

                        {section.id === "analysis" && (
                          <div className="grid md:grid-cols-3 gap-4">
                            <Card className="p-6 space-y-3 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                              <BarChart3 className="w-8 h-8 text-secondary" />
                              <h3 className="text-lg font-heading text-primary">Competitive Profiles</h3>
                              <p className="text-sm text-muted-foreground">
                                Automated ingestion and dynamic research planning
                              </p>
                              <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                                Available now
                              </Badge>
                            </Card>

                            <Card className="p-6 space-y-3 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                              <BarChart3 className="w-8 h-8 text-secondary" />
                              <h3 className="text-lg font-heading text-primary">Market Maps</h3>
                              <p className="text-sm text-muted-foreground">
                                Visualizations and scenario scaffolds
                              </p>
                              <Badge className="bg-secondary text-white">Private beta</Badge>
                            </Card>

                            <Card className="p-6 space-y-3 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                              <FileText className="w-8 h-8 text-secondary" />
                              <h3 className="text-lg font-heading text-primary">PPT/XLS Exports</h3>
                              <p className="text-sm text-muted-foreground">
                                Board-ready outputs and memo scaffolds
                              </p>
                              <Badge variant="outline">On the horizon</Badge>
                            </Card>
                          </div>
                        )}

                        {section.id === "governance" && (
                          <div className="grid md:grid-cols-2 gap-6">
                            <Card className="p-6 space-y-3 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                              <Shield className="w-8 h-8 text-secondary" />
                              <h3 className="text-xl font-heading text-primary">QA & Approvals</h3>
                              <p className="text-sm text-muted-foreground">
                                Quality gates, role-based access, and explicit approval workflows ensure every output meets standards.
                              </p>
                              <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                                Available now
                              </Badge>
                            </Card>

                            <Card className="p-6 space-y-3 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                              <FileText className="w-8 h-8 text-secondary" />
                              <h3 className="text-xl font-heading text-primary">Audit Trail</h3>
                              <p className="text-sm text-muted-foreground">
                                Versioning, redaction, and audit logs. Data residency options for compliance needs.
                              </p>
                              <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                                Available now
                              </Badge>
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
