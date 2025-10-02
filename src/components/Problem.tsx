import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Database, FileText, Users, MessageSquare, BarChart3, Folder, Mail } from "lucide-react";
import problemBackground from "@/assets/problem-background.png";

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
      stat: "2-3 weeks",
      description: "longer wait for investment committees",
      detail: "Slower, uneven quality delays key decisions."
    }
  ];

  // Tool icons representing disconnected vendor ecosystem
  const toolIcons = [Database, FileText, Users, MessageSquare, BarChart3, Folder, Mail];
  
  return (
    <section ref={ref} className="relative min-h-screen flex items-center bg-gradient-to-br from-white via-neutral/30 to-white overflow-hidden">
      {/* Background image with sail shapes */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${problemBackground})` }}
      />

      {/* Animated gradient overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1.5 }}
      />

      <div className="container mx-auto px-6 py-32 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section intro */}
          <motion.div
            className="mb-16 text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.h2
              className="text-4xl md:text-6xl lg:text-7xl text-primary leading-tight font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              The diligence stack is{" "}
              <span className="text-accent relative inline-block">
                broken.
                <motion.span
                  className="absolute bottom-0 left-0 w-full h-1 bg-accent/30"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: "100%" } : {}}
                  transition={{ duration: 0.8, delay: 0.8 }}
                />
              </span>
            </motion.h2>
            <motion.p
              className="text-xl md:text-2xl text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Most firms are stuck with fragmented tools, manual processes, and slow decision-making.
            </motion.p>
          </motion.div>

          {/* Stats grid with visual storytelling */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {problems.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.15, duration: 0.6 }}
                className="group"
              >
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-primary/10 shadow-lg hover:shadow-2xl transition-all duration-300 h-full hover:border-secondary/30">
                  <div className="flex flex-col h-full">
                    {/* Stat */}
                    <motion.div
                      className="text-5xl md:text-6xl font-bold text-secondary mb-3"
                      initial={{ scale: 0.8 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: 0.8 + index * 0.15, type: "spring", stiffness: 200 }}
                    >
                      {problem.stat}
                    </motion.div>

                    {/* Description */}
                    <div className="text-xl md:text-2xl text-primary font-semibold mb-4 leading-tight">
                      {problem.description}
                    </div>

                    {/* Detail */}
                    <div className="text-base md:text-lg text-muted-foreground leading-relaxed mt-auto">
                      {problem.detail}
                    </div>

                    {/* Decorative accent line */}
                    <motion.div
                      className="mt-6 h-1 bg-gradient-to-r from-primary/50 to-secondary/50 rounded-full"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: "100%" } : {}}
                      transition={{ delay: 1 + index * 0.15, duration: 0.6 }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
