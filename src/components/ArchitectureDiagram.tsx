import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowLeft, Users, Bot } from "lucide-react";
import { Card } from "@/components/ui/card";

interface IArchitectureDiagramProps {
  className?: string;
}

export const ArchitectureDiagram = ({ className }: IArchitectureDiagramProps) => {
  return (
    <div className={className}>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Layer - Project Command Center */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30 p-6">
            <h3 className="text-2xl md:text-3xl font-heading text-primary text-center">
              Project Command Center
            </h3>
          </Card>
        </motion.div>

        {/* Arrow Down */}
        <div className="flex justify-center">
          <ArrowDown className="w-8 h-8 text-secondary" />
        </div>

        {/* Three Pillars */}
        <div className="grid md:grid-cols-3 gap-4">
          {/* Exchange Pillar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-300 dark:border-blue-700 p-8 h-80 flex flex-col justify-center items-center">
              <h3 className="text-xl md:text-2xl font-heading text-primary mb-4 text-center">
                Exchange
              </h3>
              <p className="text-sm text-muted-foreground text-center">
                Data, tools, and expertise sourcing
              </p>
            </Card>
            {/* Arrow to Workspace */}
            <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2">
              <ArrowRight className="w-6 h-6 text-secondary" />
            </div>
          </motion.div>

          {/* Workspace Pillar (Core) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <Card className="bg-gradient-to-br from-primary/20 to-secondary/20 border-primary/40 p-8 h-80 flex flex-col justify-center items-center">
              <h3 className="text-xl md:text-2xl font-heading text-primary mb-4 text-center">
                Workspace<br />(Core)
              </h3>
              <div className="flex gap-4 items-center justify-center mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-secondary" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                Three-tier human-AI collaboration
              </p>
            </Card>
            {/* Arrows bidirectional with Knowledge Base */}
            <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2">
              <ArrowRight className="w-6 h-6 text-secondary" />
            </div>
          </motion.div>

          {/* Knowledge Base Pillar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="relative"
          >
            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-300 dark:border-green-700 p-8 h-80 flex flex-col justify-center items-center">
              <h3 className="text-xl md:text-2xl font-heading text-primary mb-4 text-center">
                Knowledge Base
              </h3>
              <p className="text-sm text-muted-foreground text-center">
                Institutional memory that compounds over time
              </p>
            </Card>
            {/* Arrow back to Workspace */}
            <div className="hidden md:block absolute top-1/2 -left-2 transform -translate-y-1/2">
              <ArrowLeft className="w-6 h-6 text-secondary" />
            </div>
          </motion.div>
        </div>

        {/* Arrow Up from all pillars */}
        <div className="flex justify-center">
          <ArrowDown className="w-8 h-8 text-secondary transform rotate-180" />
        </div>

        {/* Foundation Layer - Document Intelligence */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Card className="bg-gradient-to-r from-accent/10 to-accent/20 border-accent/30 p-8">
            <h3 className="text-2xl md:text-3xl font-heading text-primary text-center">
              Document Intelligence
            </h3>
            <p className="text-sm text-muted-foreground text-center mt-2">
              The Foundation Layer - AI That Understands Your Documents
            </p>
          </Card>
        </motion.div>

        {/* Descriptive text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-8"
        >
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-4xl mx-auto">
            WindShift unifies diligence workflows through three core pillars—Exchange, Workspace, and Knowledge Base—managed by the Project Command Center and powered by Document Intelligence at the foundation. Data and expertise flow in through the Exchange, humans and AI agents collaborate in the Workspace, and everything feeds into the Knowledge Base for institutional memory. Document Intelligence processes all your documents at the foundation layer, making them queryable and reusable across every workflow above.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
