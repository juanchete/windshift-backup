import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GSAPProgressBar } from "@/components/GSAPProgressBar";
import {
  TrendingUp,
  Zap,
  Mail,
  FileText,
  Bell,
  CheckCircle2,
} from "lucide-react";
import solutionBackground from "@/assets/solution-background.png";
import heroSailBackground from "@/assets/hero-sail-background.png";
import { ParticleSystem } from "@/components/ParticleSystem";

gsap.registerPlugin(ScrollTrigger);

export default function Investors() {
  const location = useLocation();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");

  // Scroll to top when component mounts or route changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const container = containerRef.current;
    if (!wrapper || !container) return;

    const sectionsArray = gsap.utils.toArray<HTMLElement>(".investor-section");

    const ctx = gsap.context(() => {
      const scrollTween = gsap.to(sectionsArray, {
        xPercent: -100 * (sectionsArray.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          pin: true,
          scrub: 1,
          end: () => `+=${container.offsetWidth}`,
          invalidateOnRefresh: true,
        },
      });

      sectionsArray.forEach((section) => {
        const animElements = section.querySelectorAll(".anim");
        gsap.from(animElements, {
          y: -130,
          opacity: 0,
          duration: 2,
          ease: "elastic.out(1, 0.5)",
          stagger: 0.1,
          scrollTrigger: {
            trigger: section,
            containerAnimation: scrollTween,
            start: "left center",
            toggleActions: "play none none reverse",
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const handleEmailFounder = () => {
    window.location.href = "mailto:founder@windshift.io";
  };

  const handleRequestDeck = () => {
    // Handle investor deck request
    console.log("Request investor deck");
  };

  const handleJoinUpdates = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email subscription
    console.log("Join updates:", email);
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
              <div className="inline-block px-6 py-2 bg-primary-foreground/10 rounded-full mb-4">
                <span className="text-primary-foreground font-semibold tracking-wide">FOR INVESTORS</span>
              </div>
              <h1 className="text-4xl md:text-6xl text-primary-foreground font-heading">
                Investment Opportunity
              </h1>
              <p className="text-2xl text-primary-foreground/80 max-w-2xl mx-auto">
                WindShift is launching now with core capabilities operational and a clear path to full-platform maturity. We're opening early access to collect user feedback, refine our roadmap, and prepare for our seed raise.
              </p>
            </motion.div>
          </div>
        </section>

        {/* GSAP Horizontal Scroll Content Sections */}
        <section id="investors-scroll" className="relative bg-white overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
            style={{ backgroundImage: `url(${solutionBackground})` }}
          />

          <GSAPProgressBar
            triggerId="investors-scroll"
            variant="light"
            position="top"
          />

          <div ref={wrapperRef} className="relative">
            <div ref={containerRef} className="flex" style={{ width: `${3 * 100}vw` }}>
              {/* Panel 1: What's Operational & What's Coming */}
              <div className="investor-section w-screen h-screen flex-shrink-0 px-3 sm:px-6 md:px-12 py-3 sm:py-6 md:py-8 flex items-center">
                <div className="max-w-5xl w-full mx-auto flex flex-col">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                    <div className="anim">
                      <Card className="p-3 sm:p-4 md:p-6 shadow-elegant bg-gradient-to-br from-primary/5 to-secondary/5">
                  <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl text-primary font-heading mb-2 sm:mb-3 md:mb-4">
                    What's Operational Today
                  </h2>
                  <ul className="space-y-1 sm:space-y-1.5 md:space-y-2 text-xs sm:text-sm md:text-base text-muted-foreground">
                    <li className="flex gap-1.5 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span>Document Intelligence (full suite)</span>
                    </li>
                    <li className="flex gap-1.5 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span>WindShift Data (aviation, expanding)</span>
                    </li>
                    <li className="flex gap-1.5 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span>Competitive Profiler agent</span>
                    </li>
                    <li className="flex gap-1.5 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span>Agentic Deep Research tool</span>
                    </li>
                    <li className="flex gap-1.5 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span>Project management layer</span>
                    </li>
                      </ul>
                      </Card>
                    </div>

                    <div className="anim">
                      <Card className="p-3 sm:p-4 md:p-6 shadow-elegant">
                  <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl text-primary font-heading mb-2 sm:mb-3 md:mb-4">
                    What's Coming Soon
                  </h2>
                  <ul className="space-y-1 sm:space-y-1.5 md:space-y-2 text-xs sm:text-sm md:text-base text-muted-foreground">
                    <li className="flex gap-1.5 sm:gap-2">
                      <span className="text-accent">→</span>
                      <span>Additional agent teams</span>
                    </li>
                    <li className="flex gap-1.5 sm:gap-2">
                      <span className="text-accent">→</span>
                      <span>External vendor integrations</span>
                    </li>
                    <li className="flex gap-1.5 sm:gap-2">
                      <span className="text-accent">→</span>
                      <span>Expanded domain tools</span>
                    </li>
                    <li className="flex gap-1.5 sm:gap-2">
                      <span className="text-accent">→</span>
                      <span>Multi-industry datasets</span>
                    </li>
                    <li className="flex gap-1.5 sm:gap-2">
                      <span className="text-accent">→</span>
                      <span>Knowledge Base infrastructure</span>
                    </li>
                      </ul>
                      </Card>
                    </div>
                  </div>

                  {/* Page Indicators */}
                  <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                    <div className="w-4 sm:w-6 h-1 sm:h-1.5 rounded-full bg-primary"></div>
                    <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-primary/30"></div>
                    <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-primary/30"></div>
                  </div>

                  {/* Scroll Hint */}
                  <div className="text-center mt-2 sm:mt-3 text-muted-foreground text-xs animate-pulse">
                    <span className="hidden sm:inline">Scroll to explore →</span>
                    <span className="sm:hidden">Swipe to explore →</span>
                  </div>
                </div>
              </div>

              {/* Panel 2: The Opportunity & Business Model */}
              <div className="investor-section w-screen h-screen flex-shrink-0 px-3 sm:px-6 md:px-12 py-3 sm:py-6 md:py-8 flex items-center">
                <div className="max-w-5xl w-full mx-auto flex flex-col">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                    {/* The Opportunity */}
                    <div className="anim">
                      <Card className="p-3 sm:p-4 md:p-6 shadow-elegant">
                  <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-primary" />
                    </div>
                    <div className="space-y-1.5 sm:space-y-2 md:space-y-3">
                      <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl text-primary font-heading">
                        The Opportunity
                      </h2>
                      <div className="space-y-1 sm:space-y-1.5 md:space-y-2 text-xs sm:text-sm md:text-base text-muted-foreground leading-tight">
                        <p>
                          <strong className="text-primary">Market:</strong> $110B+ annual DD spend
                        </p>
                        <p>
                          <strong className="text-primary">Initial wedge:</strong> $1.7B aerospace & defense
                        </p>
                        <p>
                          <strong className="text-primary">Expansion:</strong> $34B CDD, then $76B broader market
                        </p>
                      </div>
                        </div>
                      </div>
                      </Card>
                    </div>

                    {/* Business Model */}
                    <div className="anim">
                      <Card className="p-3 sm:p-4 md:p-6 shadow-elegant">
                  <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-secondary" />
                    </div>
                    <div className="space-y-1.5 sm:space-y-2 md:space-y-3">
                      <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl text-primary font-heading">
                        Business Model
                      </h2>
                      <ul className="space-y-1 sm:space-y-1.5 md:space-y-2 text-xs sm:text-sm md:text-base text-muted-foreground">
                        <li className="flex gap-1.5 sm:gap-2">
                          <span><strong className="text-primary">SaaS:</strong> Value-based pricing</span>
                        </li>
                        <li className="flex gap-1.5 sm:gap-2">
                          <span><strong className="text-primary">White-label:</strong> Enterprise solutions</span>
                        </li>
                        <li className="flex gap-1.5 sm:gap-2">
                          <span><strong className="text-primary">Customized:</strong> Customer-specific solutions</span>
                        </li>
                      </ul>
                        </div>
                      </div>
                      </Card>
                    </div>
                  </div>

                  {/* Page Indicators */}
                  <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                    <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-primary/30"></div>
                    <div className="w-4 sm:w-6 h-1 sm:h-1.5 rounded-full bg-primary"></div>
                    <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-primary/30"></div>
                  </div>
                </div>
              </div>

              {/* Panel 3: Why Now */}
              <div className="investor-section w-screen h-screen flex-shrink-0 px-3 sm:px-6 md:px-12 py-3 sm:py-6 md:py-8 flex items-center">
                <div className="max-w-5xl w-full mx-auto flex flex-col">
                  <div className="anim">
                    <Card className="p-3 sm:p-4 md:p-6 shadow-elegant bg-gradient-to-br from-accent/5 to-primary/5">
                  <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-accent" />
                    </div>
                    <div className="space-y-1.5 sm:space-y-2 md:space-y-3">
                      <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl text-primary font-heading">
                        Why Now
                      </h2>
                      <ul className="space-y-1 sm:space-y-1.5 md:space-y-2 text-xs sm:text-sm md:text-base text-muted-foreground leading-tight">
                        <li className="flex gap-1.5 sm:gap-2">
                          <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span>83% of PE leaders say current approaches suboptimal</span>
                        </li>
                        <li className="flex gap-1.5 sm:gap-2">
                          <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span>68% of GPs plan to incorporate AI tools this year</span>
                        </li>
                        <li className="flex gap-1.5 sm:gap-2">
                          <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span>No single platform addresses full workflow</span>
                        </li>
                        <li className="flex gap-1.5 sm:gap-2">
                          <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span>First to combine multi-agent, marketplace, memory</span>
                        </li>
                      </ul>
                      </div>
                    </div>
                    </Card>
                  </div>

                  {/* Page Indicators */}
                  <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                    <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-primary/30"></div>
                    <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-primary/30"></div>
                    <div className="w-4 sm:w-6 h-1 sm:h-1.5 rounded-full bg-primary"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Get in Touch Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <motion.div
              className="max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl text-primary font-heading mb-4">
                  Get in Touch
                </h2>
                <p className="text-lg text-muted-foreground">
                  Interested in the raise or want to learn more? Choose your preferred path.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {/* Email the Founder */}
                <Card className="p-8 space-y-4 hover:shadow-hover transition-smooth cursor-pointer" onClick={handleEmailFounder}>
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Mail className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-heading text-primary">
                    Email the Founder
                  </h3>
                  <p className="text-muted-foreground">
                    Direct line to the team. Get answers fast.
                  </p>
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    onClick={handleEmailFounder}
                  >
                    Send email
                  </Button>
                </Card>

                {/* Request Investor Deck */}
                <Card className="p-8 space-y-4 hover:shadow-hover transition-smooth">
                  <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <FileText className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-heading text-primary">
                    Request Investor Deck
                  </h3>
                  <p className="text-muted-foreground">
                    Get the full story: market, metrics, roadmap.
                  </p>
                  <Button
                    className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    onClick={handleRequestDeck}
                  >
                    Request deck
                  </Button>
                </Card>
              </div>

              {/* Email Updates Form */}
              <Card className="p-8 bg-gradient-to-br from-accent/5 to-secondary/5">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Bell className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading text-primary mb-2">
                      Join Investor Updates
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Quarterly updates on traction, product, and fundraising milestones
                    </p>
                  </div>
                </div>

                <form onSubmit={handleJoinUpdates} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="investor-email">Email address</Label>
                    <Input
                      id="investor-email"
                      type="email"
                      placeholder="you@fund.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-white"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    Subscribe to updates
                  </Button>
                </form>
              </Card>

              {/* Confidentiality Note */}
              <p className="text-xs text-center text-muted-foreground mt-8">
                Confidential details shared via investor deck request. All materials subject to NDA.
              </p>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
