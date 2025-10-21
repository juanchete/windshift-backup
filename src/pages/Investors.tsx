import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

export default function Investors() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [email, setEmail] = useState("");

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

        {/* Content Sections */}
        <section
          ref={ref}
          className="relative py-16 overflow-hidden bg-white"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${solutionBackground})` }}
          />

          <div className="container mx-auto px-6 relative z-10 max-w-5xl space-y-16">
            {/* What's Operational Today & What's Coming Soon - Side by Side */}
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="h-full"
              >
                <Card className="p-10 shadow-elegant bg-gradient-to-br from-primary/5 to-secondary/5 h-full">
                  <h2 className="text-3xl md:text-4xl text-primary font-heading mb-6">
                    What's Operational Today
                  </h2>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                      <span>Document Intelligence (full suite)</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                      <span>WindShift Data (aviation, expanding to procurement/labor/technical)</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                      <span>Competitive Profiler agent</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                      <span>Agentic Deep Research tool</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                      <span>Knowledge Base infrastructure</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                      <span>Project management layer</span>
                    </li>
                  </ul>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1, duration: 0.8 }}
                className="h-full"
              >
                <Card className="p-10 shadow-elegant h-full">
                  <h2 className="text-3xl md:text-4xl text-primary font-heading mb-6">
                    What's Coming Soon
                  </h2>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-accent">→</span>
                      <span>Additional agent teams (market mapping, forecasting, voice-of-customer)</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent">→</span>
                      <span>External vendor network integrations</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent">→</span>
                      <span>Expanded domain tools</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent">→</span>
                      <span>Multi-industry datasets</span>
                    </li>
                  </ul>
                </Card>
              </motion.div>
            </div>

            {/* The Opportunity, Business Model, and Why Now - 2-Column Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* The Opportunity */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="h-full"
              >
                <Card className="p-10 shadow-elegant h-full">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-8 h-8 text-primary" />
                    </div>
                    <div className="space-y-4">
                      <h2 className="text-3xl md:text-4xl text-primary font-heading">
                        The Opportunity
                      </h2>
                      <div className="space-y-3 text-muted-foreground leading-relaxed">
                        <p>
                          <strong className="text-primary">Market:</strong> $110B+ annual due diligence spend globally
                        </p>
                        <p>
                          <strong className="text-primary">Our initial wedge:</strong> $1.7B aerospace & defense commercial diligence market
                        </p>
                        <p>
                          <strong className="text-primary">Expansion path:</strong> $34B total CDD market, then $76B broader diligence market
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Business Model */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="h-full"
              >
                <Card className="p-10 shadow-elegant h-full">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-8 h-8 text-secondary" />
                    </div>
                    <div className="space-y-4">
                      <h2 className="text-3xl md:text-4xl text-primary font-heading">
                        Business Model
                      </h2>
                      <ul className="space-y-3 text-muted-foreground">
                        <li className="flex gap-3">
                          <span className="text-primary font-semibold">•</span>
                          <span><strong className="text-primary">SaaS subscriptions:</strong> Value-based pricing</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="text-primary font-semibold">•</span>
                          <span><strong className="text-primary">White-label enterprise solutions</strong> for consulting firms</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Why Now - Full Width */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="md:col-span-2"
              >
                <Card className="p-10 shadow-elegant bg-gradient-to-br from-accent/5 to-primary/5">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-8 h-8 text-accent" />
                    </div>
                    <div className="space-y-4">
                      <h2 className="text-3xl md:text-4xl text-primary font-heading">
                        Why Now
                      </h2>
                      <ul className="space-y-3 text-muted-foreground leading-relaxed">
                        <li className="flex gap-3">
                          <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span>83% of PE leaders say current diligence approaches are suboptimal</span>
                        </li>
                        <li className="flex gap-3">
                          <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span>68% of GPs plan to incorporate AI tools this year</span>
                        </li>
                        <li className="flex gap-3">
                          <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span>No single platform addresses the full diligence workflow</span>
                        </li>
                        <li className="flex gap-3">
                          <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span>We're the first to combine multi-agent orchestration with marketplace and institutional memory</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Card>
              </motion.div>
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
