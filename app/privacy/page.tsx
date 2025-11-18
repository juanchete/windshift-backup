"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Eye } from "lucide-react";

export default function Privacy() {
  const pathname = usePathname();

  // Scroll to top when component mounts or route changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <>
      <Navigation />
      <main className="overflow-x-hidden">
        <section className="relative min-h-screen py-32 bg-background">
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
                  <Eye className="w-10 h-10 text-primary" />
                </div>
                <h1 className="text-4xl md:text-6xl text-primary font-heading">
                  Privacy Policy
                </h1>
                <p className="text-muted-foreground">
                  Last updated: {new Date().toLocaleDateString()}
                </p>
              </div>

              {/* Content */}
              <Card className="p-8 space-y-8 prose prose-lg max-w-none">
                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">Introduction</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    WindShift ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our diligence platform.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">Information We Collect</h2>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    We collect information that you provide directly to us, including:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Account information (name, email, company)</li>
                    <li>Documents and data you upload to the platform</li>
                    <li>Usage data and analytics</li>
                    <li>Communication preferences</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">How We Use Your Information</h2>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    We use the information we collect to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Provide, maintain, and improve our services</li>
                    <li>Process your documents and generate insights</li>
                    <li>Send you technical notices and support messages</li>
                    <li>Respond to your requests and inquiries</li>
                    <li>Protect against fraudulent or illegal activity</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">Data Security</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We implement appropriate technical and organizational measures to protect your data, including encryption at rest and in transit, access controls, and regular security audits. See our Security page for more details.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">Data Retention</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We retain your information for as long as necessary to provide our services and comply with legal obligations. You can request deletion of your data at any time.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">Your Rights</h2>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    You have the right to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Access your personal data</li>
                    <li>Correct inaccurate data</li>
                    <li>Request deletion of your data</li>
                    <li>Object to processing of your data</li>
                    <li>Export your data</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    If you have questions about this Privacy Policy, please contact us at{" "}
                    <a href="mailto:privacy@windshift.io" className="text-secondary hover:text-secondary/80 transition-colors">
                      privacy@windshift.io
                    </a>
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
