import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArrows } from "@/components/ScrollArrows";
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
      { icon: Users, label: "Workspace", available: true },
      { icon: BarChart3, label: "Agent Teams", available: true },
      { icon: Database, label: "Domain Tools", available: true },
      { icon: Shield, label: "Collections", available: true },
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
      { icon: Users, label: "Workspace", available: true },
      { icon: BarChart3, label: "Agent Teams", available: true },
      { icon: FileText, label: "Domain Tools", available: true },
      { icon: Shield, label: "Collections", available: true },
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
      { icon: BarChart3, label: "Agent Teams", available: true },
      { icon: Users, label: "Workspace", available: true },
      { icon: Database, label: "Collections", available: true },
      { icon: FileText, label: "Domain Tools", available: true },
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
      { icon: FileText, label: "Domain Tools", available: true },
      { icon: BarChart3, label: "Agent Teams", available: true },
      { icon: Database, label: "Collections", available: true },
      { icon: Shield, label: "Orchestration", available: true },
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
      { icon: FileText, label: "Domain Tools", available: true },
      { icon: Shield, label: "Orchestration", available: true },
      { icon: Database, label: "Collections", available: true },
      { icon: BarChart3, label: "Agent Teams", available: true },
    ],
  },
];

export default function Customers() {
  const ref = useRef(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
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
              className="text-center max-w-4xl mx-auto space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl text-primary-foreground font-heading">
                Built on Aerospace. Designed for Any Industry.
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
                Launching in aerospace, expanding to healthcare, technology, industrials, and financial services
              </p>
            </motion.div>
          </div>
        </section>

        {/* Horizontal Snap Scroll Customer Segments */}
        <section ref={ref} className="relative min-h-screen bg-white">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${problemBackground})` }}
          />

          <ScrollArrows currentIndex={currentPanel} totalCount={customerSegments.length + 1} variant="light" onNavigate={handleNavigate} />

          <div className="relative z-10 h-screen">
            <div
              ref={scrollContainerRef}
              className="h-full overflow-x-auto overflow-y-hidden scrollbar-hide snap-x snap-mandatory"
            >
              <div className="flex h-full">
                {customerSegments.map((segment, segmentIndex) => {
                  const Icon = segment.icon;

                  return (
                    <motion.div
                      key={segment.title}
                      className="flex-shrink-0 w-screen h-full snap-center snap-always px-4 sm:px-6 md:px-12 py-8 overflow-y-auto"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: segmentIndex * 0.1, duration: 0.6 }}
                    >
                      <div className="max-w-4xl w-full mx-auto flex flex-col h-full justify-start sm:justify-center">
                        {/* Segment Header */}
                        <div className="flex items-center justify-center gap-4 mb-6 sm:mb-8">
                          <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-primary" />
                          </div>
                          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary font-heading text-center">
                            {segment.title}
                          </h2>
                        </div>

                        <p className="text-base sm:text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-6 sm:mb-8">
                          {segment.description}
                        </p>

                        {/* Content Card */}
                        <Card className="p-6 sm:p-8 space-y-6 shadow-elegant hover:shadow-hover transition-smooth">
                          {/* Benefits */}
                          <div className="space-y-4">
                            <h3 className="text-lg sm:text-xl font-heading text-primary">
                              Key Benefits
                            </h3>
                            <div className="space-y-3">
                              {segment.benefits.map((benefit, idx) => (
                                <motion.div
                                  key={idx}
                                  className="flex gap-3"
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                                  transition={{ delay: 0.2 + idx * 0.1, duration: 0.6 }}
                                >
                                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                                  <span className="text-sm sm:text-base text-muted-foreground">
                                    {benefit}
                                  </span>
                                </motion.div>
                              ))}
                            </div>
                          </div>

                          {/* Capabilities Matrix */}
                          <div className="pt-6 border-t border-border">
                            <p className="text-xs sm:text-sm text-muted-foreground mb-4 font-medium">
                              KEY CAPABILITIES
                            </p>
                            <div className="flex flex-wrap gap-2 sm:gap-3">
                              {segment.capabilities.map((cap, idx) => {
                                const CapIcon = cap.icon;
                                return (
                                  <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ delay: 0.4 + idx * 0.1, duration: 0.4 }}
                                  >
                                    <Badge
                                      variant="outline"
                                      className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2"
                                    >
                                      <CapIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                      <span className="text-xs sm:text-sm">{cap.label}</span>
                                      {cap.available && (
                                        <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-secondary" />
                                      )}
                                    </Badge>
                                  </motion.div>
                                );
                              })}
                            </div>
                          </div>
                        </Card>

                        {/* Page Indicators */}
                        <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
                          {customerSegments.map((_, idx) => (
                            <div
                              key={idx}
                              className={`h-1.5 sm:h-2 rounded-full transition-all ${
                                idx === segmentIndex
                                  ? "w-6 sm:w-8 bg-primary"
                                  : "w-1.5 sm:w-2 bg-primary/30"
                              }`}
                            />
                          ))}
                        </div>

                        {/* Scroll Hint */}
                        {segmentIndex === 0 && (
                          <div className="text-center mt-4 sm:mt-6 text-muted-foreground text-xs sm:text-sm animate-pulse">
                            <span className="hidden sm:inline">Scroll horizontally →</span>
                            <span className="sm:hidden">Swipe horizontally →</span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}

                {/* Final CTA Panel */}
                <motion.div
                  className="flex-shrink-0 w-screen h-full snap-center snap-always px-4 sm:px-6 md:px-12 py-8 overflow-y-auto"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  <div className="max-w-3xl w-full mx-auto flex flex-col h-full justify-start sm:justify-center">
                    <Card className="p-6 sm:p-8 md:p-10 lg:p-12 bg-gradient-to-br from-primary/5 to-secondary/5 border-secondary/20 shadow-elegant">
                      <div className="flex flex-col items-center text-center gap-4 sm:gap-6">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-secondary/10 flex items-center justify-center">
                          <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-secondary" />
                        </div>
                        <div className="space-y-3 sm:space-y-4">
                          <h3 className="text-2xl sm:text-3xl md:text-4xl font-heading text-primary">
                            Ready to see WindShift in action?
                          </h3>
                          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                            Request a demo tailored to your workflow, or start exploring the platform today
                          </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                          <a
                            href="/contact"
                            className="inline-flex items-center justify-center px-8 py-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-smooth font-semibold shadow-elegant hover:shadow-hover"
                          >
                            Request a demo
                          </a>
                          <a
                            href="/signin"
                            className="inline-flex items-center justify-center px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-smooth font-semibold shadow-elegant hover:shadow-hover"
                          >
                            Start demo
                          </a>
                        </div>
                      </div>
                    </Card>

                    {/* Page Indicator for CTA */}
                    <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
                      {[...customerSegments, { final: true }].map((_, idx) => (
                        <div
                          key={idx}
                          className={`h-1.5 sm:h-2 rounded-full transition-all ${
                            idx === customerSegments.length
                              ? "w-6 sm:w-8 bg-primary"
                              : "w-1.5 sm:w-2 bg-primary/30"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
        {/* Industry Expansion Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <motion.div
              className="max-w-5xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl text-primary font-heading mb-4">
                  Aerospace-Grade Rigor. Built for Every Industry.
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  We're launching in aerospace because we know it deeply—but the platform is designed to scale across industries
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <Card className="p-8 space-y-4 shadow-elegant">
                  <h3 className="text-2xl font-heading text-primary">
                    Why Aerospace First
                  </h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-2">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span><strong className="text-primary">Deep expertise:</strong> 25+ years in aerospace M&A, supply chain, and competitive intelligence</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span><strong className="text-primary">Toughest requirements:</strong> Complex regulations, global supply chains, technical depth forces robust architecture</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span><strong className="text-primary">Proven relationships:</strong> Established network across PE firms, primes, suppliers, and industry experts</span>
                    </li>
                  </ul>
                </Card>

                <Card className="p-8 space-y-4 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant">
                  <h3 className="text-2xl font-heading text-primary">
                    Platform Advantages for Other Industries
                  </h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-2">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span><strong className="text-primary">Regulatory rigor:</strong> Built to handle complex compliance requirements</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span><strong className="text-primary">Technical depth:</strong> Handles complex technical documents and data structures</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span><strong className="text-primary">Global scale:</strong> Designed for international operations and multi-jurisdiction requirements</span>
                    </li>
                  </ul>
                </Card>
              </div>

              {/* Expansion Roadmap */}
              <Card className="p-8 space-y-6">
                <h3 className="text-2xl font-heading text-primary text-center">
                  Industry Expansion Roadmap
                </h3>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="space-y-2">
                    <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto">
                      <span className="text-lg font-bold text-secondary">Q1</span>
                    </div>
                    <h4 className="font-semibold text-primary text-center">Healthcare</h4>
                    <p className="text-sm text-muted-foreground text-center">
                      Regulatory documents, clinical trial analysis, provider due diligence
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto">
                      <span className="text-lg font-bold text-secondary">Q2</span>
                    </div>
                    <h4 className="font-semibold text-primary text-center">Technology</h4>
                    <p className="text-sm text-muted-foreground text-center">
                      IP analysis, competitive positioning, product roadmap assessment
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto">
                      <span className="text-lg font-bold text-secondary">Q3</span>
                    </div>
                    <h4 className="font-semibold text-primary text-center">Industrials</h4>
                    <p className="text-sm text-muted-foreground text-center">
                      Supply chain mapping, manufacturing operations, quality systems
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto">
                      <span className="text-lg font-bold text-secondary">Q4</span>
                    </div>
                    <h4 className="font-semibold text-primary text-center">Financial Services</h4>
                    <p className="text-sm text-muted-foreground text-center">
                      Transaction analysis, portfolio company assessment, regulatory review
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-border text-center">
                  <p className="text-muted-foreground leading-relaxed">
                    <strong className="text-primary">Modular architecture means new industries require domain-specific datasets and agent training—not platform rebuilds.</strong> The core capabilities (Document Intelligence, Knowledge Base, Workspace) are industry-agnostic by design.
                  </p>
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
