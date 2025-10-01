import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Bot, User, BookOpen } from "lucide-react";
import { SailShape } from "./SailShape";

export const Solution = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-accent/10 py-32">
      {/* Brand-aligned sail shapes decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large gradient sail - top right */}
        <motion.div
          className="absolute -top-20 -right-32 w-[700px] h-[700px] opacity-18"
          initial={{ x: 100, opacity: 0, rotate: -20 }}
          animate={isInView ? { x: 0, opacity: 0.18, rotate: -20 } : {}}
          transition={{ duration: 1.2 }}
        >
          <SailShape variant="gradient" opacity={0.18} rotation={-20} />
        </motion.div>

        {/* White accent sail - bottom left */}
        <motion.div
          className="absolute -bottom-20 -left-20 w-[500px] h-[500px] opacity-12"
          initial={{ x: -100, opacity: 0, rotate: 30 }}
          animate={isInView ? { x: 0, opacity: 0.12, rotate: 30 } : {}}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <SailShape variant="white" opacity={0.12} rotation={30} />
        </motion.div>

        {/* Blue accent sail - center */}
        <motion.div
          className="absolute top-1/3 left-1/4 w-[400px] h-[400px] opacity-10"
          initial={{ opacity: 0, rotate: 15 }}
          animate={isInView ? { opacity: 0.1, rotate: 15 } : {}}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          <SailShape variant="blue" opacity={0.1} rotation={15} />
        </motion.div>

        {/* Additional white sail - top left */}
        <motion.div
          className="absolute -top-32 -left-10 w-[450px] h-[450px] opacity-14"
          initial={{ x: -80, opacity: 0, rotate: -25 }}
          animate={isInView ? { x: 0, opacity: 0.14, rotate: -25 } : {}}
          transition={{ duration: 1.2, delay: 0.6 }}
        >
          <SailShape variant="white" opacity={0.14} rotation={-25} />
        </motion.div>

        {/* Blue sail - bottom right */}
        <motion.div
          className="absolute -bottom-10 right-10 w-[350px] h-[350px] opacity-11"
          initial={{ x: 80, opacity: 0, rotate: 20 }}
          animate={isInView ? { x: 0, opacity: 0.11, rotate: 20 } : {}}
          transition={{ duration: 1.2, delay: 0.8 }}
        >
          <SailShape variant="blue" opacity={0.11} rotation={20} />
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
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent mx-auto flex items-center justify-center">
                    <Bot className="w-8 h-8 text-white" />
                  </div>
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
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto flex items-center justify-center">
                    <User className="w-8 h-8 text-white" />
                  </div>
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
                  <div className="w-16 h-16 rounded-full bg-white mx-auto flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-accent" />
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
