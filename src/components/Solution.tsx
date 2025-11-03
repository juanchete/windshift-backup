import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ShoppingCart, Users, Database, FileText, Shield } from "lucide-react";
import solutionBackground from "@/assets/solution-background.png";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export const Solution = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  return (
    <section ref={ref} className="relative min-h-[60vh] flex items-center bg-white overflow-hidden">
      {/* Background image with sail shapes */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${solutionBackground})` }}
      />

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-16">
          {/* Text content */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl text-primary leading-tight font-bold">
              Three Pillars and a Foundation
            </h2>

            <p className="text-xl text-primary max-w-3xl mx-auto font-medium">
              WindShift integrates your entire diligence workflow in a single collaborative platform. Three core pillars for sourcing, analysis, and institutional memory—built on a foundation of intelligent document processing. Aerospace-grade rigor, built for any industry.
            </p>
          </motion.div>
          
          {/* Three Pillars and Foundation Architecture */}
          <motion.div
            className="relative max-w-4xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="flex flex-col items-center">
              {/* Project Command Center Row */}
              <motion.div
                className="w-full mb-6"
                initial={{ opacity: 0, y: -20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-lg p-4 shadow-elegant border border-secondary/20">
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-lg font-heading text-primary font-bold">Project Command Center</h3>
                      <p className="text-sm text-muted-foreground">Secure Collaboration with Complete Oversight</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Three Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-8">
                {/* Pillar 1: WindShift Exchange */}
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, y: -30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6, duration: 0.6 }}
                >
                  <div className="bg-white rounded-2xl shadow-elegant p-6 space-y-4 border-4 border-secondary h-64 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <ShoppingCart className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-heading text-xl text-primary font-bold text-center">WindShift Exchange</h3>
                    <p className="text-sm text-muted-foreground text-center">Access external vendors and WindShift data sources</p>
                  </div>
                </motion.div>

                {/* Pillar 2: WindShift Workspace */}
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, y: -30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  <div className="bg-white rounded-2xl shadow-elegant p-6 space-y-4 border-4 border-secondary h-64 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-heading text-xl text-primary font-bold text-center">WindShift Workspace</h3>
                    <p className="text-sm text-muted-foreground text-center">Orchestrate workflows with agent teams and domain-specific tools</p>
                  </div>
                </motion.div>

                {/* Pillar 3: Project Knowledge Base */}
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, y: -30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1.0, duration: 0.6 }}
                >
                  <div className="bg-white rounded-2xl shadow-elegant p-6 space-y-4 border-4 border-secondary h-64 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <Database className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-heading text-xl text-primary font-bold text-center">Project Knowledge Base</h3>
                    <p className="text-sm text-muted-foreground text-center">Centralized repository for documents and insights</p>
                  </div>
                </motion.div>
              </div>

              {/* Foundation Base */}
              <motion.div
                className="w-full"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl shadow-2xl p-8 space-y-4">
                  <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                    <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                      <FileText className="w-10 h-10 text-primary" />
                    </div>
                    <div className="text-center md:text-left">
                      <h3 className="font-heading text-2xl text-white font-bold mb-2">Document Intelligence</h3>
                      <p className="text-white/90">AI-powered document processing, collections management, and agentic retrieval - the foundation layer</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
