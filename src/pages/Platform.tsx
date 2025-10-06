import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Users,
  Bot,
  Database,
  FileText,
  BarChart3,
  Shield,
  CheckCircle2,
} from "lucide-react";
import solutionBackground from "@/assets/solution-background.png";

const Section = ({ children, background }: { children: React.ReactNode; background?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      {background && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${background})` }}
        />
      )}
      <motion.div
        className="container mx-auto px-6 py-32 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        {children}
      </motion.div>
    </section>
  );
};

const lifecycleSteps = [
  { name: "Scope", icon: CheckCircle2 },
  { name: "Ingest", icon: ArrowRight },
  { name: "Understand", icon: Database },
  { name: "Analyze", icon: BarChart3 },
  { name: "Validate", icon: Shield },
  { name: "Deliver", icon: FileText },
];

export default function Platform() {
  return (
    <>
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Section 1: Lifecycle */}
        <Section background={solutionBackground}>
          <div className="text-center max-w-4xl mx-auto space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl text-primary font-heading">
                Diligence Lifecycle
              </h2>
              <p className="text-xl text-muted-foreground">
                A structured workflow that guides every deal from intake to IC-ready outputs
              </p>
            </div>

            {/* Lifecycle diagram */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {lifecycleSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="p-6 text-center space-y-3 hover:shadow-hover transition-smooth">
                      <div className="w-12 h-12 mx-auto rounded-full bg-secondary/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-secondary" />
                      </div>
                      <h3 className="font-heading text-primary">{step.name}</h3>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every step writes into your Project Knowledge Base, creating a living record of your diligence work
            </p>
          </div>
        </Section>

        {/* Section 2: Collaboration */}
        <Section>
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl md:text-6xl text-primary font-heading">
                Team × Agent Collaboration
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Humans and agents work together. Handoffs are visible. Approvals are explicit.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Human team */}
              <Card className="p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-heading text-primary">Human Team</h3>
                </div>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>Review and approve agent outputs</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>Provide strategic direction and context</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>Make final decisions on critical insights</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>Maintain quality standards and guardrails</span>
                  </li>
                </ul>
              </Card>

              {/* AI agents */}
              <Card className="p-8 space-y-6 bg-gradient-to-br from-secondary/5 to-accent/5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                    <Bot className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-heading text-primary">AI Agents</h3>
                </div>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>Automate document processing and analysis</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>Generate profiles, maps, and scenarios</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>Surface insights from knowledge base</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>Create draft outputs for human review</span>
                  </li>
                </ul>
              </Card>
            </div>

            <div className="mt-12 text-center">
              <Badge className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-2">
                Every collaboration saves to Knowledge Base
              </Badge>
            </div>
          </div>
        </Section>

        {/* Section 3: Project Knowledge Base */}
        <Section background={solutionBackground}>
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center">
                <Database className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-4xl md:text-6xl text-primary font-heading">
                Project Knowledge Base
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Your institutional memory. Work compounds. Ask questions and get cited answers fast.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <Card className="p-6 space-y-3">
                <h3 className="text-xl font-heading text-primary">Living Record</h3>
                <p className="text-muted-foreground">
                  Every document, insight, and decision captured automatically
                </p>
              </Card>
              <Card className="p-6 space-y-3">
                <h3 className="text-xl font-heading text-primary">Grounded Retrieval</h3>
                <p className="text-muted-foreground">
                  Get answers with citations pointing to source documents
                </p>
              </Card>
              <Card className="p-6 space-y-3">
                <h3 className="text-xl font-heading text-primary">Reusable Assets</h3>
                <p className="text-muted-foreground">
                  Analysis blocks portable across deals and teams
                </p>
              </Card>
            </div>
          </div>
        </Section>

        {/* Section 4: Data & Docs */}
        <Section>
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-4xl md:text-6xl text-primary font-heading">
                Data & Docs
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Investment-grade document intelligence with parsing, tables/figures extraction, and grounded retrieval
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-8 space-y-4">
                <FileText className="w-10 h-10 text-secondary" />
                <h3 className="text-2xl font-heading text-primary">Adaptive Parsing</h3>
                <p className="text-muted-foreground">
                  Handle PDFs, Office documents, and images. Extract tables and figures with normalization.
                </p>
                <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                  Available now
                </Badge>
              </Card>

              <Card className="p-8 space-y-4">
                <Database className="w-10 h-10 text-secondary" />
                <h3 className="text-2xl font-heading text-primary">Hybrid Retrieval</h3>
                <p className="text-muted-foreground">
                  Vector + structured search with citations. Collections, sharing, and progress tracking.
                </p>
                <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                  Available now
                </Badge>
              </Card>
            </div>
          </div>
        </Section>

        {/* Section 5: Analysis & Insights */}
        <Section background={solutionBackground}>
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-4xl md:text-6xl text-primary font-heading">
                Analysis & Insights
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Scalable competitive intelligence with profiles, maps, scenarios, and IC-ready exports
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-8 space-y-4">
                <BarChart3 className="w-10 h-10 text-secondary" />
                <h3 className="text-xl font-heading text-primary">Competitive Profiles</h3>
                <p className="text-muted-foreground text-sm">
                  Automated ingestion and dynamic research planning
                </p>
                <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                  Available now
                </Badge>
              </Card>

              <Card className="p-8 space-y-4">
                <BarChart3 className="w-10 h-10 text-secondary" />
                <h3 className="text-xl font-heading text-primary">Market Maps</h3>
                <p className="text-muted-foreground text-sm">
                  Visualizations and scenario scaffolds
                </p>
                <Badge className="bg-secondary text-white">Private beta</Badge>
              </Card>

              <Card className="p-8 space-y-4">
                <FileText className="w-10 h-10 text-secondary" />
                <h3 className="text-xl font-heading text-primary">PPT/XLS Exports</h3>
                <p className="text-muted-foreground text-sm">
                  Board-ready outputs and memo scaffolds
                </p>
                <Badge variant="outline">On the horizon</Badge>
              </Card>
            </div>
          </div>
        </Section>

        {/* Section 6: Governance & Reporting */}
        <Section>
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-4xl md:text-6xl text-primary font-heading">
                Governance & Reporting
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Built-in quality control with guardrails, approvals, and audit-ready artifacts
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-8 space-y-4">
                <Shield className="w-10 h-10 text-secondary" />
                <h3 className="text-2xl font-heading text-primary">QA & Approvals</h3>
                <p className="text-muted-foreground">
                  Quality gates, role-based access, and explicit approval workflows ensure every output meets standards.
                </p>
                <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                  Available now
                </Badge>
              </Card>

              <Card className="p-8 space-y-4">
                <FileText className="w-10 h-10 text-secondary" />
                <h3 className="text-2xl font-heading text-primary">Audit Trail</h3>
                <p className="text-muted-foreground">
                  Versioning, redaction, and audit logs. Data residency options for compliance needs.
                </p>
                <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                  Available now
                </Badge>
              </Card>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
