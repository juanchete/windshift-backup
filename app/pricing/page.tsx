"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, Zap } from "lucide-react";

export default function Pricing() {
  const pathname = usePathname();

  // Scroll to top when component mounts or route changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <>
      <Navigation />
      <main className="overflow-x-hidden">
        <section className="relative min-h-[80vh] py-16 bg-background">
          <div className="container mx-auto px-6 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              {/* Header */}
              <div className="text-center space-y-4">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-secondary/10 flex items-center justify-center">
                  <DollarSign className="w-10 h-10 text-secondary" />
                </div>
                <h1 className="text-4xl md:text-6xl text-primary font-heading">
                  Pricing
                </h1>
                <p className="text-xl text-muted-foreground">
                  Paid from Day 1 with an Early Access pilot
                </p>
              </div>

              {/* Content */}
              <Card className="p-12 text-center space-y-8 bg-gradient-to-br from-primary/5 to-secondary/5">
                <div className="space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
                    <Zap className="w-8 h-8 text-accent" />
                  </div>
                  <h2 className="text-3xl font-heading text-primary">
                    Early Access Pricing
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                    We're working with select teams during Early Access to scope pilots that deliver Day-1 value. Pricing is customized based on your use case, team size, and data volume.
                  </p>
                </div>

                <div className="space-y-3 text-left max-w-xl mx-auto">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary mt-2" />
                    <p className="text-muted-foreground">
                      <strong className="text-primary">Scoped pilots:</strong> Start with a focused use case and scale as you see value
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary mt-2" />
                    <p className="text-muted-foreground">
                      <strong className="text-primary">No credit card for demo:</strong> Explore the platform risk-free with sample data
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary mt-2" />
                    <p className="text-muted-foreground">
                      <strong className="text-primary">Transparent pricing:</strong> Know exactly what you're paying for before you commit
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <p className="text-sm text-muted-foreground mb-6">
                    Standard pricing tiers coming Q2 2025. Contact us to discuss your pilot.
                  </p>
                  <Button
                    size="lg"
                    className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    onClick={() => window.location.href = "/contact"}
                  >
                    Request pilot pricing
                  </Button>
                </div>
              </Card>

              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Questions about pricing?{" "}
                  <a href="/contact" className="text-secondary hover:text-secondary/80 transition-colors">
                    Get in touch
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
