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
  Target,
  Zap,
  Mail,
  FileText,
  Bell,
} from "lucide-react";
import solutionBackground from "@/assets/solution-background.png";
import heroSailBackground from "@/assets/hero-sail-background.png";
import { ParticleSystem } from "@/components/ParticleSystem";

export default function Investors() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [email, setEmail] = useState("");

  const handleEmailFounder = () => {
    window.location.href = "mailto:founder@windshift.ai";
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
              <h1 className="text-4xl md:text-6xl text-primary-foreground font-heading">
                Early Access is Open
              </h1>
              <p className="text-2xl text-primary-foreground/80 max-w-2xl mx-auto">
                Seed raise to follow launch. Get in early on the future of diligence.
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

          <div className="container mx-auto px-6 relative z-10 max-w-5xl space-y-24">
            {/* Why Now */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Card className="p-12 shadow-elegant">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-8 h-8 text-primary" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-3xl md:text-4xl text-primary font-heading">
                      Why Now
                    </h2>
                    <div className="space-y-3 text-muted-foreground leading-relaxed">
                      <p>
                        <strong className="text-primary">Market shift:</strong> Diligence teams are drowning in vendors, manual workflows, and context loss. The old stack is broken.
                      </p>
                      <p>
                        <strong className="text-primary">AI-readiness:</strong> Document understanding, retrieval, and generation are finally production-ready. The technology exists to unify the stack.
                      </p>
                      <p>
                        <strong className="text-primary">Platform convergence:</strong> Teams want one workspace, not seven tools. Human × Agent collaboration with built-in governance is the new standard.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* What We're Building */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <Card className="p-12 shadow-elegant">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Target className="w-8 h-8 text-secondary" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-3xl md:text-4xl text-primary font-heading">
                      What We're Building
                    </h2>
                    <div className="space-y-3 text-muted-foreground leading-relaxed">
                      <p>
                        A <strong className="text-primary">full-scope diligence platform</strong> with a living Knowledge Base and human × agent collaboration.
                      </p>
                      <p>
                        <strong className="text-primary">Four core capabilities:</strong> Data & Docs, Analysis & Insights, Expert & Data Network, Governance & Reporting.
                      </p>
                      <p>
                        <strong className="text-primary">Day-1 value:</strong> Teams start with a scoped pilot, bring live data, and ship IC-ready outputs fast.
                      </p>
                      <p>
                        <strong className="text-primary">Platform advantage:</strong> Work compounds. Every document, insight, and approval writes into the Knowledge Base. Context never leaks.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* What We Plan to Prove */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <Card className="p-12 shadow-elegant">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-8 h-8 text-accent" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-3xl md:text-4xl text-primary font-heading">
                      What We Plan to Prove (6–12 months)
                    </h2>
                    <div className="space-y-3 text-muted-foreground leading-relaxed">
                      <p>
                        <strong className="text-primary">Conversion to pilot:</strong> 20%+ of demo users request a live data pilot
                      </p>
                      <p>
                        <strong className="text-primary">Time-to-first-output:</strong> Scoped pilots ship IC-ready artifacts in &lt;2 weeks
                      </p>
                      <p>
                        <strong className="text-primary">Cost savings:</strong> 30–50% reduction in diligence vendor spend and manual hours
                      </p>
                      <p>
                        <strong className="text-primary">Knowledge Base value:</strong> Teams reuse analysis blocks across 3+ deals, accelerating each subsequent project
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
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
