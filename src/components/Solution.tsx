import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

export const Solution = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-accent/10 py-32">
      {/* Sail shapes decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          className="absolute top-0 right-0 w-96 h-96 opacity-15"
          initial={{ x: 100, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 0.15 } : {}}
          transition={{ duration: 1.2 }}
        >
          <div className="w-full h-full">
            <svg viewBox="0 0 200 300" className="w-full h-full">
              <defs>
                <linearGradient id="solutionSailGreen" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(95, 64%, 74%)" />
                  <stop offset="100%" stopColor="hsl(95, 64%, 90%)" />
                </linearGradient>
              </defs>
              <path d="M 0 0 L 200 0 L 100 300 Z" fill="url(#solutionSailGreen)" />
            </svg>
          </div>
        </motion.div>
        <motion.div 
          className="absolute bottom-0 left-0 w-64 h-64 opacity-10"
          initial={{ x: -100, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 0.1 } : {}}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <div className="w-full h-full">
            <svg viewBox="0 0 200 300" className="w-full h-full">
              <path d="M 0 0 L 200 0 L 100 300 Z" fill="hsl(210, 39%, 85%)" />
            </svg>
          </div>
        </motion.div>
      </div>
      
      <div className="container mx-auto px-6 py-32">
        <div className="max-w-5xl mx-auto text-center space-y-16">
          {/* Text content */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl text-primary leading-tight uppercase">
              One unified workspace
            </h2>
            
            <p className="text-xl text-primary/80 max-w-3xl mx-auto font-medium">
              Clear guardrails. Repeatable outcomes. Everything in one place.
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
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent mx-auto" />
                  <p className="font-heading text-lg">Agent</p>
                </div>
              </motion.div>
              
              {/* Arrow with animated dot */}
              <motion.div
                className="relative flex items-center"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.8 }}
              >
                <ArrowRight className="w-12 h-12 text-secondary" />
                <motion.div
                  className="absolute w-3 h-3 bg-accent rounded-full"
                  animate={{ x: [0, 48, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>
              
              {/* Human Reviewer */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 }}
              >
                <div className="bg-white rounded-2xl shadow-elegant p-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto" />
                  <p className="font-heading text-lg">Human Reviewer</p>
                </div>
              </motion.div>
              
              {/* Arrow with animated dot */}
              <motion.div
                className="relative flex items-center"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.2 }}
              >
                <ArrowRight className="w-12 h-12 text-secondary" />
                <motion.div
                  className="absolute w-3 h-3 bg-accent rounded-full"
                  animate={{ x: [0, 48, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 0.5 }}
                />
              </motion.div>
              
              {/* Knowledge Base */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 1.4 }}
              >
                <div className="bg-accent rounded-2xl shadow-elegant p-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-white mx-auto flex items-center justify-center text-2xl">
                    📚
                  </div>
                  <p className="font-heading text-lg text-accent-foreground">Knowledge Base</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
