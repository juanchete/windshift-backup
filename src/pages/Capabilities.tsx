import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
} from "lucide-react";
import whatYouGetBackground from "@/assets/what-you-get-background.png";
import heroSailBackground from "@/assets/hero-sail-background.png";
import { ParticleSystem } from "@/components/ParticleSystem";

interface ICapability {
  icon: any;
  title: string;
  description: string;
  badge: string;
  badgeVariant: "success" | "beta" | "horizon";
}

const capabilityGroups = [
  {
    groupTitle: "Data & Docs",
    groupIcon: FileText,
    capabilities: [
      {
        icon: FileSearch,
        title: "Adaptive Parsing",
        description: "PDFs, Office files, and images with table/figure extraction and normalization",
        badge: "Available now",
        badgeVariant: "success" as const,
      },
      {
        icon: Search,
        title: "Hybrid Retrieval",
        description: "Vector + structured search with citations for grounded answers",
        badge: "Available now",
        badgeVariant: "success" as const,
      },
      {
        icon: Database,
        title: "Collections & Sharing",
        description: "Organized document collections with progress tracking and team sharing",
        badge: "Available now",
        badgeVariant: "success" as const,
      },
    ],
  },
  {
    groupTitle: "Analysis & Insights",
    groupIcon: BarChart3,
    capabilities: [
      {
        icon: Users,
        title: "Competitive Profiles",
        description: "Scalable profiling with automated ingestion and dynamic research planning",
        badge: "Available now",
        badgeVariant: "success" as const,
      },
      {
        icon: TrendingUp,
        title: "Market Maps",
        description: "Landscape mapping and scenario scaffolds with visual outputs",
        badge: "Private beta",
        badgeVariant: "beta" as const,
      },
      {
        icon: BarChart3,
        title: "Visualizations",
        description: "Dynamic charts, tables, and data-driven insights from multiple sources",
        badge: "Private beta",
        badgeVariant: "beta" as const,
      },
      {
        icon: FileText,
        title: "PPT/XLS Exports",
        description: "Board-ready outputs and memo scaffolds for IC presentations",
        badge: "On the horizon",
        badgeVariant: "horizon" as const,
      },
    ],
  },
  {
    groupTitle: "Expert & Data Network",
    groupIcon: Globe,
    capabilities: [
      {
        icon: Users,
        title: "Expert Sourcing",
        description: "Multi-vendor sourcing, screening, scheduling, and payment workflows",
        badge: "Private beta",
        badgeVariant: "beta" as const,
      },
      {
        icon: FileText,
        title: "Transcript Extraction",
        description: "Automated transcript processing with structured insight extraction",
        badge: "Private beta",
        badgeVariant: "beta" as const,
      },
      {
        icon: Globe,
        title: "Vendor Connectors",
        description: "Direct integrations with data and expert network providers",
        badge: "Private beta",
        badgeVariant: "beta" as const,
      },
    ],
  },
  {
    groupTitle: "Governance & Reporting",
    groupIcon: Shield,
    capabilities: [
      {
        icon: CheckCircle2,
        title: "QA Gates & Approvals",
        description: "Quality checkpoints and role-based approval workflows for every output",
        badge: "Available now",
        badgeVariant: "success" as const,
      },
      {
        icon: Lock,
        title: "Access Control",
        description: "Role-based access, versioning, and redaction capabilities",
        badge: "Available now",
        badgeVariant: "success" as const,
      },
      {
        icon: FileText,
        title: "Audit Logs",
        description: "Complete audit trail of all actions, decisions, and approvals",
        badge: "Available now",
        badgeVariant: "success" as const,
      },
      {
        icon: Shield,
        title: "Data Residency",
        description: "Compliance options for data storage and processing location",
        badge: "On the horizon",
        badgeVariant: "horizon" as const,
      },
    ],
  },
];

export default function Capabilities() {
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
              className="text-center max-w-4xl mx-auto space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl text-primary-foreground font-heading">
                Capabilities & Tools
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
                Four core capability groups with availability badges. Built for decisive teams who need speed and rigor.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Capabilities Grid */}
        <section
          ref={ref}
          className="relative min-h-[80vh] py-16 overflow-hidden bg-white"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: `url(${whatYouGetBackground})` }}
          />

          <div className="container mx-auto px-6 relative z-10">
            <div className="space-y-12">
              {capabilityGroups.map((group, groupIndex) => {
                const GroupIcon = group.groupIcon;
                return (
                  <motion.div
                    key={group.groupTitle}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: groupIndex * 0.2, duration: 0.8 }}
                  >
                    {/* Group Header */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                        <GroupIcon className="w-8 h-8 text-primary" />
                      </div>
                      <h2 className="text-3xl md:text-4xl text-primary font-heading">
                        {group.groupTitle}
                      </h2>
                    </div>

                    {/* Capabilities Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {group.capabilities.map((capability, capIndex) => {
                        const Icon = capability.icon;
                        return (
                          <motion.div
                            key={capability.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                              delay: groupIndex * 0.2 + capIndex * 0.1,
                              duration: 0.6,
                            }}
                          >
                            <Card className="h-full p-6 space-y-4 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                                <Icon className="w-6 h-6 text-secondary" />
                              </div>

                              <h3 className="text-xl font-heading text-primary">
                                {capability.title}
                              </h3>

                              <p className="text-muted-foreground text-sm leading-relaxed">
                                {capability.description}
                              </p>

                              <Badge
                                className={`w-fit ${
                                  capability.badgeVariant === "success"
                                    ? "bg-gradient-to-r from-primary to-secondary text-white"
                                    : capability.badgeVariant === "beta"
                                    ? "bg-secondary text-white"
                                    : "bg-muted text-muted-foreground"
                                }`}
                              >
                                {capability.badge}
                              </Badge>
                            </Card>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Callout Section */}
            <motion.div
              className="mt-12 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-secondary/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-secondary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-heading text-primary">
                      Collaboration is visible
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Human reviewers and agents leave a trail. Every approval, every edit, every decision is recorded.
                      Approved outputs automatically land in your Project Knowledge Base, creating institutional memory
                      that compounds over time.
                    </p>
                  </div>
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
