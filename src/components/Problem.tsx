import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { SailShape } from "./SailShape";
import { Database, FileText, Users, MessageSquare, BarChart3, Folder, Mail } from "lucide-react";

export const Problem = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const problems = [
    "Too many vendors",
    "Manual ingestion and version chaos",
    "Weak audit trails",
    "Slower to IC, uneven quality"
  ];

  // Tool icons representing disconnected vendor ecosystem
  const toolIcons = [Database, FileText, Users, MessageSquare, BarChart3, Folder, Mail];
  
  return (
    <section ref={ref} className="relative min-h-screen flex items-center bg-white overflow-hidden">
      {/* Single large sail - dramatic diagonal across section */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large blue sail sweeping from top-right to bottom-left */}
        <motion.div
          className="absolute -top-60 -right-40 w-[1600px] h-[1600px]"
          initial={{ opacity: 0, x: 100 }}
          animate={isInView ? { opacity: 0.45, x: 0 } : {}}
          transition={{ duration: 1.4 }}
        >
          <SailShape variant="blue" opacity={1} rotation={-42} />
        </motion.div>
      </div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          {/* Left column - Text */}
          <motion.div
            className="md:col-span-3 space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl text-primary leading-tight">
              The diligence stack is <span className="text-accent">broken.</span>
            </h2>
            
            <div className="space-y-3 text-lg text-muted-foreground">
              {problems.map((problem, index) => (
                <motion.p
                  key={problem}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="w-2 h-2 bg-secondary rounded-full flex-shrink-0" />
                  {problem}
                </motion.p>
              ))}
            </div>
          </motion.div>
          
          {/* Right column - Illustration */}
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              {/* Disconnected tools illustration */}
              <div className="grid grid-cols-3 gap-4">
                {toolIcons.map((Icon, i) => (
                  <motion.div
                    key={i}
                    className="aspect-square bg-neutral rounded-lg flex items-center justify-center shadow-elegant"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Icon className="w-8 h-8 text-primary/40" />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
