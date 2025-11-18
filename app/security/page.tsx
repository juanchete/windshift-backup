"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Shield, Lock, Database, CheckCircle2 } from "lucide-react";

export default function Security() {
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
                <div className="w-20 h-20 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Shield className="w-10 h-10 text-primary" />
                </div>
                <h1 className="text-4xl md:text-6xl text-primary font-heading">
                  Security
                </h1>
                <p className="text-xl text-muted-foreground">
                  Enterprise-grade security for your sensitive diligence data
                </p>
              </div>

              {/* Content */}
              <Card className="p-8 space-y-8">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Lock className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <h2 className="text-2xl font-heading text-primary mb-2">
                        Data Encryption
                      </h2>
                      <p className="text-muted-foreground leading-relaxed">
                        All data is encrypted at rest (AES-256) and in transit (TLS 1.3). Your documents and insights are protected with bank-level encryption.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Database className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <h2 className="text-2xl font-heading text-primary mb-2">
                        Data Residency
                      </h2>
                      <p className="text-muted-foreground leading-relaxed">
                        Choose where your data lives. Support for regional data residency requirements coming soon.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <h2 className="text-2xl font-heading text-primary mb-2">
                        Access Controls
                      </h2>
                      <p className="text-muted-foreground leading-relaxed">
                        Role-based access control, audit logs, and approval workflows. Every action is tracked and traceable.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <h2 className="text-2xl font-heading text-primary mb-2">
                        Compliance
                      </h2>
                      <p className="text-muted-foreground leading-relaxed">
                        SOC 2 Type II compliance in progress. GDPR and CCPA ready. Regular security audits and penetration testing.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    For detailed security information or to discuss enterprise security requirements, please{" "}
                    <a href="/contact" className="text-secondary hover:text-secondary/80 transition-colors">
                      contact our team
                    </a>.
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
