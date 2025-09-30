import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { SailShape } from "./SailShape";

export const Problem = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  const problems = [
    "Too many vendors",
    "Manual ingestion and version chaos",
    "Weak audit trails",
    "Slower to IC, uneven quality"
  ];
  
  return (
    <section ref={ref} className="relative min-h-screen flex items-center bg-white overflow-hidden">
      {/* Diagonal navy shape in top-right */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          <polygon points="100,0 100,100 0,0" fill="hsl(223, 72%, 13%)" />
        </svg>
      </div>
      
      {/* Small sail accent in bottom-left */}
      <div className="absolute bottom-8 left-8 w-32 h-48">
        <SailShape variant="green" opacity={0.3} />
      </div>
      
      <div className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          {/* Left column - Text */}
          <motion.div
            className="md:col-span-3 space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl text-primary leading-tight">
              The diligence stack is <span className="text-destructive">broken</span>.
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
                {[...Array(7)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="aspect-square bg-neutral rounded-lg flex items-center justify-center shadow-elegant"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="w-8 h-8 bg-primary/20 rounded" />
                  </motion.div>
                ))}
              </div>
              
              {/* Connection lines showing complexity */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {[...Array(12)].map((_, i) => (
                  <motion.line
                    key={i}
                    x1={`${Math.random() * 100}%`}
                    y1={`${Math.random() * 100}%`}
                    x2={`${Math.random() * 100}%`}
                    y2={`${Math.random() * 100}%`}
                    stroke="hsl(207, 100%, 28%)"
                    strokeWidth="1"
                    opacity="0.3"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ delay: 1 + i * 0.05, duration: 0.5 }}
                  />
                ))}
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
