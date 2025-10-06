import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  TrendingUp,
  Zap,
  Briefcase,
  Users,
  CheckCircle2,
  FileText,
  BarChart3,
  Shield,
  Database,
} from "lucide-react";
import problemBackground from "@/assets/problem-background.png";
import heroSailBackground from "@/assets/hero-sail-background.png";
import { ParticleSystem } from "@/components/ParticleSystem";

const customerSegments = [
  {
    title: "Investors (LPs, Family Offices)",
    icon: Building2,
    description: "Faster, clearer visibility into deal progress and risks",
    benefits: [
      "Faster, clearer visibility into deal progress and risks",
      "Consistent artifacts and audit trail",
      "On-demand answers from the Knowledge Base",
    ],
    capabilities: [
      { icon: FileText, label: "Data & Docs", available: true },
      { icon: BarChart3, label: "Analysis", available: true },
      { icon: Database, label: "Knowledge Base", available: true },
      { icon: Shield, label: "Governance", available: true },
    ],
  },
  {
    title: "Private Equity",
    icon: TrendingUp,
    description: "Win speed to thesis with fewer vendors to coordinate",
    benefits: [
      "Win speed to thesis; fewer vendors to coordinate",
      "Reusable analysis blocks across deals",
      "IC-ready outputs with citations",
    ],
    capabilities: [
      { icon: FileText, label: "Data & Docs", available: true },
      { icon: BarChart3, label: "Analysis", available: true },
      { icon: Users, label: "Expert Network", available: true },
      { icon: Shield, label: "Governance", available: true },
    ],
  },
  {
    title: "Venture Capital",
    icon: Zap,
    description: "From signal to conviction — faster",
    benefits: [
      "From signal to conviction — faster",
      "Landscape mapping and expert workflows",
      "Fact-checked summaries; transcript extraction",
    ],
    capabilities: [
      { icon: BarChart3, label: "Market Maps", available: true },
      { icon: Users, label: "Expert Network", available: true },
      { icon: Database, label: "Knowledge Base", available: true },
      { icon: FileText, label: "Documents", available: true },
    ],
  },
  {
    title: "Investment Banking",
    icon: Briefcase,
    description: "Sharper CIMs and faster buyer Q&A",
    benefits: [
      "Sharper CIMs; faster buyer Q&A",
      "Reusable visuals and common KPIs",
      "Portable analysis blocks across processes",
    ],
    capabilities: [
      { icon: FileText, label: "Data & Docs", available: true },
      { icon: BarChart3, label: "Visualizations", available: true },
      { icon: Database, label: "Knowledge Base", available: true },
      { icon: Shield, label: "Governance", available: true },
    ],
  },
  {
    title: "Advisors (Consultants, Lawyers, Accountants)",
    icon: Users,
    description: "Standardize workflows without losing rigor",
    benefits: [
      "Standardize workflows without losing rigor",
      "Centralize sources; accelerate artifact generation",
      "Approvals and governance built in",
    ],
    capabilities: [
      { icon: FileText, label: "Documents", available: true },
      { icon: Shield, label: "Approvals", available: true },
      { icon: Database, label: "Knowledge Base", available: true },
      { icon: BarChart3, label: "Analysis", available: true },
    ],
  },
];

export default function Customers() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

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
              className="text-center max-w-4xl mx-auto space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl text-primary-foreground font-heading">
                Built for Decisive Teams
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
                From investors to advisors, WindShift delivers speed and rigor across every diligence workflow
              </p>
            </motion.div>
          </div>
        </section>

        {/* Customers Grid */}
        <section
          ref={ref}
          className="relative py-16 overflow-hidden bg-white"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${problemBackground})` }}
          />

          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
              {customerSegments.map((segment, index) => {
                const Icon = segment.icon;
                return (
                  <motion.div
                    key={segment.title}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.15, duration: 0.8 }}
                  >
                    <Card className="h-full p-8 space-y-6 shadow-elegant hover:shadow-hover transition-smooth">
                      {/* Header */}
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-7 h-7 text-primary" />
                        </div>
                        <div>
                          <h2 className="text-2xl font-heading text-primary mb-2">
                            {segment.title}
                          </h2>
                          <p className="text-muted-foreground text-sm">
                            {segment.description}
                          </p>
                        </div>
                      </div>

                      {/* Benefits */}
                      <div className="space-y-3">
                        {segment.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex gap-3">
                            <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-muted-foreground">
                              {benefit}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Capabilities Matrix */}
                      <div className="pt-4 border-t border-border">
                        <p className="text-xs text-muted-foreground mb-3 font-medium">
                          KEY CAPABILITIES
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {segment.capabilities.map((cap, idx) => {
                            const CapIcon = cap.icon;
                            return (
                              <Badge
                                key={idx}
                                variant="outline"
                                className="flex items-center gap-2 px-3 py-1.5"
                              >
                                <CapIcon className="w-3.5 h-3.5" />
                                <span className="text-xs">{cap.label}</span>
                                {cap.available && (
                                  <CheckCircle2 className="w-3 h-3 text-secondary" />
                                )}
                              </Badge>
                            );
                          })}
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom CTA */}
            <motion.div
              className="mt-16 text-center max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
                <h3 className="text-2xl font-heading text-primary mb-4">
                  Ready to see WindShift in action?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Request a demo tailored to your workflow, or start exploring the platform today
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center px-8 py-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-smooth font-semibold"
                  >
                    Request a demo
                  </a>
                  <a
                    href="/signin"
                    className="inline-flex items-center justify-center px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-smooth font-semibold"
                  >
                    Start demo
                  </a>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
