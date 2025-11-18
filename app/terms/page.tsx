"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function Terms() {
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
                  <FileText className="w-10 h-10 text-primary" />
                </div>
                <h1 className="text-4xl md:text-6xl text-primary font-heading">
                  Terms of Service
                </h1>
                <p className="text-muted-foreground">
                  Last updated: {new Date().toLocaleDateString()}
                </p>
              </div>

              {/* Content */}
              <Card className="p-8 space-y-8 prose prose-lg max-w-none">
                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">1. Agreement to Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    By accessing or using WindShift's platform, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using the service.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">2. Use License</h2>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    We grant you a limited, non-exclusive, non-transferable license to use the WindShift platform for your internal business purposes, subject to these Terms.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    You may not: modify or copy the materials; use the materials for any commercial purpose outside of the platform; attempt to reverse engineer any software; remove any copyright or proprietary notations; or transfer the materials to another person.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">3. User Data and Content</h2>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    You retain all rights to the data and content you upload to WindShift. By uploading content, you grant us the right to process, store, and analyze your data solely to provide our services.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    You are responsible for maintaining the confidentiality of your account and for all activities under your account.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">4. Acceptable Use</h2>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    You agree not to use the service to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Violate any laws or regulations</li>
                    <li>Infringe upon intellectual property rights</li>
                    <li>Upload malicious code or viruses</li>
                    <li>Attempt to gain unauthorized access to our systems</li>
                    <li>Interfere with or disrupt the service</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">5. Payment Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Paid services are billed in advance on a subscription basis. Fees are non-refundable except as required by law. We reserve the right to change our fees with 30 days notice.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">6. Termination</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may terminate or suspend your account immediately, without prior notice, for any breach of these Terms. Upon termination, your right to use the service will cease immediately.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">7. Disclaimer</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    The service is provided "as is" without warranties of any kind. We do not warrant that the service will be uninterrupted, secure, or error-free. Your use of the service is at your own risk.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">8. Limitation of Liability</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    WindShift shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">9. Governing Law</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    These Terms shall be governed by and construed in accordance with the laws of the State of Delaware, without regard to its conflict of law provisions.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">10. Changes to Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We reserve the right to modify these Terms at any time. We will notify you of material changes via email or through the service. Your continued use of the service after such modifications constitutes acceptance of the updated Terms.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading text-primary mb-4">Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    If you have questions about these Terms, please contact us at{" "}
                    <a href="mailto:legal@windshift.io" className="text-secondary hover:text-secondary/80 transition-colors">
                      legal@windshift.io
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
