import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowLeft, Users, Bot } from "lucide-react";
import { Card } from "@/components/ui/card";

interface IArchitectureDiagramProps {
  className?: string;
}

export const ArchitectureDiagram = ({ className }: IArchitectureDiagramProps) => {
  return (
    <div className={className}>
      <div className="max-w-5xl mx-auto space-y-1.5 sm:space-y-2">
        {/* Top Layer - Project Command Center */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30 p-2 sm:p-2.5">
            <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary text-center">
              Project Command Center
            </h3>
          </Card>
        </motion.div>

        {/* Arrow Down */}
        <div className="flex justify-center">
          <ArrowDown className="w-3 h-3 sm:w-4 sm:h-4 text-secondary" />
        </div>

        {/* Three Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-2">
          {/* Exchange Pillar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-300 dark:border-blue-700 p-2 sm:p-3 h-24 sm:h-28 md:h-32 flex flex-col justify-center items-center">
              <h3 className="text-xs sm:text-sm md:text-base font-heading text-primary mb-1 text-center">
                Exchange
              </h3>
              <p className="text-[10px] sm:text-xs text-muted-foreground text-center leading-tight">
                Data, tools, expertise
              </p>
            </Card>
            {/* Arrow to Workspace */}
            <div className="hidden sm:block absolute top-1/2 -right-1 transform -translate-y-1/2">
              <ArrowRight className="w-3 h-3 text-secondary" />
            </div>
          </motion.div>

          {/* Workspace Pillar (Core) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <Card className="bg-gradient-to-br from-primary/20 to-secondary/20 border-primary/40 p-2 sm:p-3 h-24 sm:h-28 md:h-32 flex flex-col justify-center items-center">
              <h3 className="text-xs sm:text-sm md:text-base font-heading text-primary mb-1 text-center">
                Workspace (Core)
              </h3>
              <div className="flex gap-1.5 items-center justify-center mb-1">
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary" />
                </div>
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Bot className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-secondary" />
                </div>
              </div>
              <p className="text-[10px] sm:text-xs text-muted-foreground text-center leading-tight">
                Human-AI collaboration
              </p>
            </Card>
            {/* Arrows bidirectional with Knowledge Base */}
            <div className="hidden sm:block absolute top-1/2 -right-1 transform -translate-y-1/2">
              <ArrowRight className="w-3 h-3 text-secondary" />
            </div>
          </motion.div>

          {/* Knowledge Base Pillar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="relative"
          >
            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-300 dark:border-green-700 p-2 sm:p-3 h-24 sm:h-28 md:h-32 flex flex-col justify-center items-center">
              <h3 className="text-xs sm:text-sm md:text-base font-heading text-primary mb-1 text-center">
                Knowledge Base
              </h3>
              <p className="text-[10px] sm:text-xs text-muted-foreground text-center leading-tight">
                Institutional memory
              </p>
            </Card>
            {/* Arrow back to Workspace */}
            <div className="hidden sm:block absolute top-1/2 -left-1 transform -translate-y-1/2">
              <ArrowLeft className="w-3 h-3 text-secondary" />
            </div>
          </motion.div>
        </div>

        {/* Arrow Up from all pillars */}
        <div className="flex justify-center">
          <ArrowDown className="w-3 h-3 sm:w-4 sm:h-4 text-secondary transform rotate-180" />
        </div>

        {/* Foundation Layer - Document Intelligence */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Card className="bg-gradient-to-r from-accent/10 to-accent/20 border-accent/30 p-2 sm:p-2.5">
            <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary text-center">
              Document Intelligence
            </h3>
            <p className="text-[10px] sm:text-xs text-muted-foreground text-center mt-0.5 leading-tight">
              Foundation Layer - AI That Understands Your Documents
            </p>
          </Card>
        </motion.div>

        {/* Descriptive text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-1.5 sm:mt-2"
        >
          <p className="text-muted-foreground text-[10px] sm:text-xs leading-tight max-w-3xl mx-auto">
            WindShift unifies diligence workflows through three core pillars—Exchange, Workspace, and Knowledge Base—managed by the Project Command Center and powered by Document Intelligence.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
