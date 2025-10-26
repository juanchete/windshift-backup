import { useRef, useState, useCallback } from "react";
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
import { Button } from "@/components/ui/button";
import { useGSAPHorizontalScroll } from "@/hooks/useGSAPHorizontalScroll";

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
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);
  const [currentPanel, setCurrentPanel] = useState(0);

  const totalPanels = customerSegments.length + 1;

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
          {/* Particle System Background */}
          <ParticleSystem count={40} />

          {/* Background image with bright blue sail shapes */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-50"
            style={{ backgroundImage: `url(${heroSailBackground})` }}
          />

          <div className="container mx-auto px-6 py-24 relative z-10">
            <div className="text-center max-w-4xl mx-auto space-y-6">
              <h1 className="text-4xl md:text-6xl text-primary-foreground font-heading">
                Built on Aerospace. Designed for Any Industry.
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
                Launching in aerospace, expanding to healthcare, technology, industrials, and financial services
              </p>
            </div>
          </div>
        </section>

        {/* GSAP Horizontal Scroll Customer Segments */}
        <section ref={containerRef} className="relative min-h-screen bg-white">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${problemBackground})` }}
          />

          <ScrollArrows currentIndex={currentPanel} totalCount={totalPanels} variant="light" onNavigate={handleNavigate} />

          <div className="relative z-10 min-h-screen overflow-hidden">
            <div ref={sectionsRef} className="flex min-h-screen">
                {customerSegments.map((segment, segmentIndex) => {
                  const Icon = segment.icon;

                  return (
                    <div
                      key={segment.title}
                      className="flex-shrink-0 w-screen h-screen overflow-hidden"
                    >
                      <div className="max-w-4xl w-full mx-auto flex flex-col px-3 sm:px-6 md:px-12 py-2 sm:py-4 md:py-8 h-full justify-center">
                        {/* Segment Header */}
                        <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 mb-2 sm:mb-4 md:mb-6">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-primary" />
                          </div>
                          <h2 className="text-sm sm:text-lg md:text-2xl lg:text-4xl xl:text-5xl text-primary font-heading text-center leading-tight">
                            {segment.title}
                          </h2>
                        </div>

                        <p className="text-xs sm:text-sm md:text-base lg:text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-2 sm:mb-4 md:mb-6 leading-tight">
                          {segment.description}
                        </p>

                        {/* Content Card */}
                        <Card className="p-3 sm:p-4 md:p-6 lg:p-8 space-y-3 sm:space-y-4 md:space-y-6 shadow-elegant hover:shadow-hover transition-smooth">
                          {/* Benefits */}
                          <div className="space-y-2 sm:space-y-3 md:space-y-4">
                            <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-heading text-primary">
                              Key Benefits
                            </h3>
                            <div className="space-y-1.5 sm:space-y-2 md:space-y-3">
                              {segment.benefits.map((benefit, idx) => (
                                <div
                                  key={idx}
                                  className="flex gap-2 sm:gap-2.5 md:gap-3"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 text-secondary flex-shrink-0 mt-0.5" />
                                  <span className="text-[11px] sm:text-xs md:text-sm lg:text-base text-muted-foreground leading-tight">
                                    {benefit}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Capabilities Matrix */}
                          <div className="pt-3 sm:pt-4 md:pt-6 border-t border-border">
                            <p className="text-[10px] sm:text-xs md:text-sm text-muted-foreground mb-2 sm:mb-3 md:mb-4 font-medium">
                              KEY CAPABILITIES
                            </p>
                            <div className="flex flex-wrap gap-1.5 sm:gap-2 md:gap-3">
                              {segment.capabilities.map((cap, idx) => {
                                const CapIcon = cap.icon;
                                return (
                                  <div key={idx}>
                                    <Badge
                                      variant="outline"
                                      className="flex items-center gap-1.5 sm:gap-2 px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2"
                                    >
                                      <CapIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
                                      <span className="text-[10px] sm:text-xs md:text-sm">{cap.label}</span>
                                      {cap.available && (
                                        <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 text-secondary" />
                                      )}
                                    </Badge>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </Card>

                        {/* Page Indicators */}
                        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-2 sm:mt-4 md:mt-6">
                          {customerSegments.map((_, idx) => (
                            <div
                              key={idx}
                              className={`h-1 sm:h-1.5 md:h-2 rounded-full transition-all ${
                                idx === segmentIndex
                                  ? "w-4 sm:w-6 md:w-8 bg-primary"
                                  : "w-1 sm:w-1.5 md:w-2 bg-primary/30"
                              }`}
                            />
                          ))}
                        </div>

                        {/* Scroll Hint */}
                        {segmentIndex === 0 && (
                          <div className="text-center mt-1.5 sm:mt-3 md:mt-4 text-muted-foreground text-[10px] sm:text-xs md:text-sm animate-pulse">
                            <span className="hidden sm:inline">Scroll to explore →</span>
                            <span className="sm:hidden">Swipe to explore →</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Final CTA Panel */}
                <div className="flex-shrink-0 w-screen h-screen overflow-hidden">
                  <div className="max-w-3xl w-full mx-auto flex flex-col px-3 sm:px-6 md:px-12 py-2 sm:py-4 md:py-8 h-full justify-center">
                    <Card className="p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 bg-gradient-to-br from-primary/5 to-secondary/5 border-secondary/20 shadow-elegant">
                      <div className="flex flex-col items-center text-center gap-3 sm:gap-4 md:gap-6">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full bg-secondary/10 flex items-center justify-center">
                          <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-secondary" />
                        </div>
                        <div className="space-y-2 sm:space-y-3 md:space-y-4">
                          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-heading text-primary leading-tight">
                            Ready to see WindShift in action?
                          </h3>
                          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-muted-foreground leading-tight sm:leading-snug md:leading-relaxed">
                            Request a demo tailored to your workflow, or start exploring the platform today
                          </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">

            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth text-sm sm:text-base px-6 py-4 sm:px-8 sm:py-6 w-full sm:w-48"
            >
              Try It
            </Button>
            <Button
              size="lg"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-smooth text-sm sm:text-base px-6 py-4 sm:px-8 sm:py-6 w-full sm:w-48"
            >
              Request a demo
            </Button>
                        </div>
                      </div>
                    </Card>

                    {/* Page Indicator for CTA */}
                    <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-2 sm:mt-4 md:mt-6">
                      {[...customerSegments, { final: true }].map((_, idx) => (
                        <div
                          key={idx}
                          className={`h-1 sm:h-1.5 md:h-2 rounded-full transition-all ${
                            idx === customerSegments.length
                              ? "w-4 sm:w-6 md:w-8 bg-primary"
                              : "w-1 sm:w-1.5 md:w-2 bg-primary/30"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
            </div>
          </div>
        </section>
        {/* Industry Expansion Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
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
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
