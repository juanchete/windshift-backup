import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Bot, User, BookOpen } from "lucide-react";
import solutionBackground from "@/assets/solution-background.png";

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
          
          {/* Collaborative workspace diagram */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              {/* Agent */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 }}
              >
                <div className="bg-white rounded-2xl shadow-elegant p-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto flex items-center justify-center">
                    <Bot className="w-8 h-8 text-white" />
                  </div>
                  <p className="font-heading text-lg text-primary font-bold">Agent</p>
                </div>
              </motion.div>
              
              {/* Arrow */}
              <motion.div
                className="relative flex items-center"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.8 }}
              >
                <ArrowRight className="w-12 h-12 text-secondary" />
              </motion.div>
              
              {/* Human Reviewer */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 }}
              >
                <div className="bg-white rounded-2xl shadow-elegant p-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto flex items-center justify-center">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <p className="font-heading text-lg text-primary font-bold">Human Reviewer</p>
                </div>
              </motion.div>
              
              {/* Arrow */}
              <motion.div
                className="relative flex items-center"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.2 }}
              >
                <ArrowRight className="w-12 h-12 text-secondary" />
              </motion.div>
              
              {/* Knowledge Base */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 1.4 }}
              >
                <div className="bg-neutral rounded-2xl shadow-elegant p-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-white mx-auto flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-primary" />
                  </div>
                  <p className="font-heading text-lg text-primary">Knowledge Base</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
