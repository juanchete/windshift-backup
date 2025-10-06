import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Linkedin,
  Mail,
  ArrowRight,
  Users,
  Bot,
  CheckCircle2,
} from "lucide-react";
import solutionBackground from "@/assets/solution-background.png";
import heroSailBackground from "@/assets/hero-sail-background.png";
import { ParticleSystem } from "@/components/ParticleSystem";

export default function About() {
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
                Operators turned builders
              </h1>
              <p className="text-2xl text-primary-foreground/80 max-w-2xl mx-auto">
                We shipped diligence at scale. Now we're building the platform we wanted.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Founder Section */}
        <section
          ref={ref}
          className="relative py-16 overflow-hidden bg-white"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${solutionBackground})` }}
          />

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              className="max-w-5xl mx-auto"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Card className="p-12 shadow-elegant">
                <div className="grid md:grid-cols-3 gap-8">
                  {/* Founder Photo */}
                  <div className="md:col-span-1">
                    <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-32 h-32 mx-auto rounded-full bg-primary/20 flex items-center justify-center mb-4">
                          <Users className="w-16 h-16 text-primary" />
                        </div>
                        <p className="text-sm text-muted-foreground">Founder photo</p>
                      </div>
                    </div>
                    <div className="flex justify-center gap-4 mt-6">
                      <a
                        href="#"
                        className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                      >
                        <Linkedin className="w-5 h-5 text-primary" />
                      </a>
                      <a
                        href="#"
                        className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                      >
                        <Mail className="w-5 h-5 text-primary" />
                      </a>
                    </div>
                  </div>

                  {/* Founder Bio */}
                  <div className="md:col-span-2 space-y-6">
                    <div>
                      <h2 className="text-3xl font-heading text-primary mb-2">
                        [Founder Name]
                      </h2>
                      <p className="text-lg text-secondary font-medium">
                        Founder & CEO
                      </p>
                    </div>

                    <div className="space-y-4 text-muted-foreground leading-relaxed">
                      <p>
                        [Bio paragraph 1: Deal experience and sector depth. E.g., "Led 50+ diligence processes across enterprise SaaS, healthcare, and fintech. Closed $2B+ in transactions at [Previous Firm]."]
                      </p>
                      <p>
                        [Bio paragraph 2: Pain points experienced. E.g., "Spent too many hours coordinating vendors, chasing versions, and rebuilding context. Saw teams burn cycles on manual work that should be automated."]
                      </p>
                      <p>
                        [Bio paragraph 3: Why now. E.g., "AI finally makes it possible to build the platform we always needed: one workspace that combines human expertise with intelligent automation, built-in governance, and a living knowledge base."]
                      </p>
                    </div>

                    <div className="pt-6 border-t border-border">
                      <h3 className="text-lg font-heading text-primary mb-3">
                        Why WindShift?
                      </h3>
                      <p className="text-muted-foreground">
                        The diligence stack is broken. Too many vendors, manual handoffs, version chaos. We're building the platform that unifies it all — speed, rigor, and institutional memory in one place.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Technology Team */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <motion.div
              className="text-center max-w-3xl mx-auto mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl text-primary font-heading mb-4">
                Technology Team
              </h2>
              <p className="text-lg text-muted-foreground">
                Data engineering, ML, and product experts building the future of diligence
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  name: "[Team Member 1]",
                  role: "Data Engineering Lead",
                  bio: "Ex-[Company]. Built data pipelines processing 100M+ documents. Expert in distributed systems and real-time processing.",
                },
                {
                  name: "[Team Member 2]",
                  role: "ML Engineering Lead",
                  bio: "Ex-[Company]. PhD in NLP. Shipped production ML systems serving 10M+ users. Specialized in document understanding.",
                },
                {
                  name: "[Team Member 3]",
                  role: "Product Lead",
                  bio: "Ex-[Company]. 10+ years building B2B SaaS. Deep expertise in workflow automation and user experience.",
                },
              ].map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 space-y-4 h-full shadow-elegant hover:shadow-hover transition-smooth">
                    <div className="aspect-square rounded-xl bg-gradient-to-br from-secondary/10 to-accent/10 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 mx-auto rounded-full bg-secondary/20 flex items-center justify-center mb-2">
                          <Users className="w-10 h-10 text-secondary" />
                        </div>
                        <p className="text-xs text-muted-foreground">Photo</p>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-heading text-primary">
                        {member.name}
                      </h3>
                      <p className="text-sm text-secondary font-medium">
                        {member.role}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {member.bio}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Collaboration Proof Timeline */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <motion.div
              className="max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl text-primary font-heading mb-4">
                  How We Work
                </h2>
                <p className="text-lg text-muted-foreground">
                  Human × Agent collaboration in action
                </p>
              </div>

              <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
                <div className="space-y-6">
                  {[
                    {
                      icon: Bot,
                      actor: "Agent",
                      action: "Processes documents and generates competitive profile",
                      badge: "Automated",
                    },
                    {
                      icon: ArrowRight,
                      actor: "Handoff",
                      action: "Output sent for human review with full audit trail",
                      badge: "Visible",
                    },
                    {
                      icon: Users,
                      actor: "Reviewer",
                      action: "Validates insights, adds context, approves for Knowledge Base",
                      badge: "Human judgment",
                    },
                    {
                      icon: CheckCircle2,
                      actor: "System",
                      action: "Approved work saved to Project Knowledge Base",
                      badge: "Institutional memory",
                    },
                  ].map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <div
                        key={index}
                        className="flex items-start gap-4 pb-6 last:pb-0 border-b last:border-0 border-border"
                      >
                        <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-secondary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-heading text-primary">{step.actor}</h3>
                            <Badge variant="outline" className="text-xs">
                              {step.badge}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{step.action}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Advisors (Optional) */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl text-primary font-heading mb-8">
                Advisors
              </h2>
              <Card className="p-8">
                <p className="text-muted-foreground leading-relaxed">
                  Advised by industry veterans from [Firm 1], [Firm 2], and [Firm 3]. Combined 50+ years in private equity, venture capital, and enterprise software.
                </p>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
