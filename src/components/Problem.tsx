import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { SailShape } from "./SailShape";
import { SailBackground } from "./SailBackground";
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
      {/* Subtle sail background for light sections */}
      <SailBackground variant="light" complexity="simple" />

      {/* Large diagonal navy shape in top-right - Brand diagonal element */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 z-0">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="diagonalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#000328" />
              <stop offset="100%" stopColor="#00458e" />
            </linearGradient>
          </defs>
          <polygon points="100,0 100,100 0,0" fill="url(#diagonalGradient)" opacity="0.95" />
        </svg>
      </div>

      {/* Additional diagonal accent - bottom left */}
      <div className="absolute bottom-0 left-0 w-1/3 h-1/4 z-0">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          <polygon points="0,100 100,100 0,0" fill="#ace894" opacity="0.1" />
        </svg>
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
