import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import problemOfficeBackground from "@/assets/problem-office-background.jpg";

export const Problem = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const problems = [
    {
      stat: "70%+",
      description: "of firms rely on 5+ vendors",
      detail: "Fragmented tools increase cost and complexity."
    },
    {
      stat: "60%+",
      description: "of data ingestion is still manual",
      detail: "Version chaos slows down decisions."
    },
    {
      stat: "Weak audit trails",
      description: "= higher risk",
      detail: "Compliance teams struggle to prove accuracy and integrity."
    },
    {
      stat: "Delays & Quality Issues",
      description: "impact key investment decisions",
      detail: "Slower processes and inconsistent outputs hurt deal execution."
    }
  ];
  
  return (
    <section ref={ref} className="relative min-h-[60vh] flex items-center overflow-hidden">
      {/* Office background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${problemOfficeBackground})` }}
      />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/75" />

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left side - Text content */}
            <motion.div
              className="space-y-10"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <motion.h2
                className="text-4xl md:text-5xl lg:text-6xl text-white leading-tight font-bold"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                The diligence stack is{" "}
                <span className="relative inline-block text-accent">
                  broken.
                  <motion.span
                    className="absolute bottom-0 left-0 w-full h-1 bg-accent"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: "100%" } : {}}
                    transition={{ duration: 0.8, delay: 0.8 }}
                  />
                </span>
              </motion.h2>

              <motion.p
                className="text-xl md:text-2xl text-white/90 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Most firms are stuck with fragmented tools, manual processes, and slow decision-making.
              </motion.p>
            </motion.div>

            {/* Right side - Stats grid */}
            <motion.div
              className="grid grid-cols-2 gap-6"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {problems.map((problem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
                >
                  <div className="space-y-3">
                    {/* Stat */}
                    <motion.div
                      className="text-3xl md:text-4xl font-bold text-accent"
                      initial={{ scale: 0.8 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: 0.8 + index * 0.1, type: "spring", stiffness: 200 }}
                    >
                      {problem.stat}
                    </motion.div>

                    {/* Description */}
                    <div className="text-sm md:text-base text-white font-medium leading-tight">
                      {problem.description}
                    </div>

                    {/* Detail */}
                    <div className="text-xs md:text-sm text-white/70 leading-relaxed">
                      {problem.detail}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
