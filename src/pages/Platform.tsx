import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

export default function Platform() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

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

        {/* Tabbed Content */}
        <section
          ref={ref}
          className="relative min-h-[80vh] flex items-center bg-white overflow-hidden py-16"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${solutionBackground})` }}
          />

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Tabs defaultValue="lifecycle" className="w-full">
                {/* Tab Navigation */}
                <TabsList className="grid w-full max-w-5xl mx-auto grid-cols-3 lg:grid-cols-6 mb-12 h-auto p-2 bg-secondary/10">
                  <TabsTrigger
                    value="lifecycle"
                    className="text-sm py-3 data-[state=active]:bg-white data-[state=active]:text-primary"
                  >
                    <Workflow className="w-4 h-4 mr-2" />
                    Lifecycle
                  </TabsTrigger>
                  <TabsTrigger
                    value="collaboration"
                    className="text-sm py-3 data-[state=active]:bg-white data-[state=active]:text-primary"
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Collaboration
                  </TabsTrigger>
                  <TabsTrigger
                    value="knowledge"
                    className="text-sm py-3 data-[state=active]:bg-white data-[state=active]:text-primary"
                  >
                    <Brain className="w-4 h-4 mr-2" />
                    Knowledge
                  </TabsTrigger>
                  <TabsTrigger
                    value="data"
                    className="text-sm py-3 data-[state=active]:bg-white data-[state=active]:text-primary"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Data & Docs
                  </TabsTrigger>
                  <TabsTrigger
                    value="analysis"
                    className="text-sm py-3 data-[state=active]:bg-white data-[state=active]:text-primary"
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Analysis
                  </TabsTrigger>
                  <TabsTrigger
                    value="governance"
                    className="text-sm py-3 data-[state=active]:bg-white data-[state=active]:text-primary"
                  >
                    <Lock className="w-4 h-4 mr-2" />
                    Governance
                  </TabsTrigger>
                </TabsList>

                {/* Tab 1: Lifecycle */}
                <TabsContent value="lifecycle" className="mt-0">
                  <div className="text-center max-w-4xl mx-auto space-y-8">
                    <div className="space-y-4">
                      <h2 className="text-3xl md:text-5xl text-primary font-heading">
                        Diligence Lifecycle
                      </h2>
                      <p className="text-lg text-muted-foreground">
                        A structured workflow that guides every deal from intake to IC-ready outputs
                      </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                      {lifecycleSteps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                          <motion.div
                            key={step.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: index * 0.1 }}
                          >
                            <Card className="p-4 text-center space-y-2 hover:shadow-hover transition-smooth">
                              <div className="w-10 h-10 mx-auto rounded-full bg-secondary/10 flex items-center justify-center">
                                <Icon className="w-5 h-5 text-secondary" />
                              </div>
                              <h3 className="font-heading text-sm text-primary">{step.name}</h3>
                            </Card>
                          </motion.div>
                        );
                      })}
                    </div>

                    <p className="text-muted-foreground max-w-2xl mx-auto pt-4">
                      Every step writes into your Project Knowledge Base, creating a living record of your diligence work
                    </p>
                  </div>
                </TabsContent>

                {/* Tab 2: Collaboration */}
                <TabsContent value="collaboration" className="mt-0">
                  <div className="max-w-5xl mx-auto">
                    <div className="text-center space-y-4 mb-8">
                      <h2 className="text-3xl md:text-5xl text-primary font-heading">
                        Team × Agent Collaboration
                      </h2>
                      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Humans and agents work together. Handoffs are visible. Approvals are explicit.
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <Card className="p-6 space-y-4">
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

                      <Card className="p-6 space-y-4 bg-gradient-to-br from-secondary/5 to-accent/5">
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

                    <div className="mt-6 text-center">
                      <Badge className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1.5">
                        Every collaboration saves to Knowledge Base
                      </Badge>
                    </div>
                  </div>
                </TabsContent>

                {/* Tab 3: Knowledge Base */}
                <TabsContent value="knowledge" className="mt-0">
                  <div className="max-w-4xl mx-auto text-center space-y-8">
                    <div className="space-y-4">
                      <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center">
                        <Database className="w-8 h-8 text-primary" />
                      </div>
                      <h2 className="text-3xl md:text-5xl text-primary font-heading">
                        Project Knowledge Base
                      </h2>
                      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Your institutional memory. Work compounds. Ask questions and get cited answers fast.
                      </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <Card className="p-5 space-y-2">
                        <h3 className="text-lg font-heading text-primary">Living Record</h3>
                        <p className="text-sm text-muted-foreground">
                          Every document, insight, and decision captured automatically
                        </p>
                      </Card>
                      <Card className="p-5 space-y-2">
                        <h3 className="text-lg font-heading text-primary">Grounded Retrieval</h3>
                        <p className="text-sm text-muted-foreground">
                          Get answers with citations pointing to source documents
                        </p>
                      </Card>
                      <Card className="p-5 space-y-2">
                        <h3 className="text-lg font-heading text-primary">Reusable Assets</h3>
                        <p className="text-sm text-muted-foreground">
                          Analysis blocks portable across deals and teams
                        </p>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                {/* Tab 4: Data & Docs */}
                <TabsContent value="data" className="mt-0">
                  <div className="max-w-5xl mx-auto">
                    <div className="text-center space-y-4 mb-8">
                      <h2 className="text-3xl md:text-5xl text-primary font-heading">
                        Data & Docs
                      </h2>
                      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Investment-grade document intelligence with parsing, tables/figures extraction, and grounded retrieval
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <Card className="p-6 space-y-3">
                        <FileText className="w-8 h-8 text-secondary" />
                        <h3 className="text-xl font-heading text-primary">Adaptive Parsing</h3>
                        <p className="text-sm text-muted-foreground">
                          Handle PDFs, Office documents, and images. Extract tables and figures with normalization.
                        </p>
                        <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                          Available now
                        </Badge>
                      </Card>

                      <Card className="p-6 space-y-3">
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
                  </div>
                </TabsContent>

                {/* Tab 5: Analysis & Insights */}
                <TabsContent value="analysis" className="mt-0">
                  <div className="max-w-5xl mx-auto">
                    <div className="text-center space-y-4 mb-8">
                      <h2 className="text-3xl md:text-5xl text-primary font-heading">
                        Analysis & Insights
                      </h2>
                      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Scalable competitive intelligence with profiles, maps, scenarios, and IC-ready exports
                      </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <Card className="p-6 space-y-3">
                        <BarChart3 className="w-8 h-8 text-secondary" />
                        <h3 className="text-lg font-heading text-primary">Competitive Profiles</h3>
                        <p className="text-sm text-muted-foreground">
                          Automated ingestion and dynamic research planning
                        </p>
                        <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                          Available now
                        </Badge>
                      </Card>

                      <Card className="p-6 space-y-3">
                        <BarChart3 className="w-8 h-8 text-secondary" />
                        <h3 className="text-lg font-heading text-primary">Market Maps</h3>
                        <p className="text-sm text-muted-foreground">
                          Visualizations and scenario scaffolds
                        </p>
                        <Badge className="bg-secondary text-white">Private beta</Badge>
                      </Card>

                      <Card className="p-6 space-y-3">
                        <FileText className="w-8 h-8 text-secondary" />
                        <h3 className="text-lg font-heading text-primary">PPT/XLS Exports</h3>
                        <p className="text-sm text-muted-foreground">
                          Board-ready outputs and memo scaffolds
                        </p>
                        <Badge variant="outline">On the horizon</Badge>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                {/* Tab 6: Governance & Reporting */}
                <TabsContent value="governance" className="mt-0">
                  <div className="max-w-5xl mx-auto">
                    <div className="text-center space-y-4 mb-8">
                      <h2 className="text-3xl md:text-5xl text-primary font-heading">
                        Governance & Reporting
                      </h2>
                      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Built-in quality control with guardrails, approvals, and audit-ready artifacts
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <Card className="p-6 space-y-3">
                        <Shield className="w-8 h-8 text-secondary" />
                        <h3 className="text-xl font-heading text-primary">QA & Approvals</h3>
                        <p className="text-sm text-muted-foreground">
                          Quality gates, role-based access, and explicit approval workflows ensure every output meets standards.
                        </p>
                        <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                          Available now
                        </Badge>
                      </Card>

                      <Card className="p-6 space-y-3">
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
                  </div>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
