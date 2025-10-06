import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Bot, User, BookOpen } from "lucide-react";
import problemOfficeBackground from "@/assets/problem-office-background.jpg";
import solutionBackground from "@/assets/solution-background.png";

export const ProblemSolution = () => {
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

  return (
    <section ref={ref} className="relative min-h-[50vh] flex items-center overflow-hidden">
      <div className="w-full grid lg:grid-cols-2">
        {/* LEFT SIDE - PROBLEM */}
        <div className="relative min-h-[50vh] flex items-center overflow-hidden">
          {/* Office background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${problemOfficeBackground})` }}
          />

          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/90 to-primary/85" />

          <div className="container mx-auto px-6 py-16 relative z-10">
            <div className="max-w-2xl">
              {/* Text content */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8 }}
              >
                <motion.h2
                  className="text-3xl md:text-4xl lg:text-5xl text-white leading-tight font-bold"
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
                  className="text-lg md:text-xl text-white/90 leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  Most firms are stuck with fragmented tools, manual processes, and slow decision-making.
                </motion.p>
              </motion.div>

              {/* Stats grid - compact */}
              <motion.div
                className="grid grid-cols-2 gap-4 mt-8"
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
                    className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-all duration-300"
                  >
                    <div className="space-y-2">
                      {/* Stat */}
                      <motion.div
                        className="text-2xl md:text-3xl font-bold text-accent"
                        initial={{ scale: 0.8 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ delay: 0.8 + index * 0.1, type: "spring", stiffness: 200 }}
                      >
                        {problem.stat}
                      </motion.div>

                      {/* Description */}
                      <div className="text-sm text-white font-medium leading-tight">
                        {problem.description}
                      </div>

                      {/* Detail */}
                      <div className="text-xs text-white/70 leading-relaxed">
                        {problem.detail}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - SOLUTION */}
        <div className="relative min-h-[50vh] flex items-center bg-white overflow-hidden">
          {/* Background image with sail shapes */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{ backgroundImage: `url(${solutionBackground})` }}
          />

          <div className="container mx-auto px-6 py-16 relative z-10">
            <div className="max-w-2xl mx-auto text-center space-y-10">
              {/* Text content */}
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h2 className="text-3xl md:text-4xl lg:text-5xl text-primary leading-tight font-bold">
                  One <span className="text-secondary">unified</span> workspace
                </h2>

                <p className="text-lg md:text-xl text-primary font-medium">
                  Clear guardrails. Repeatable outcomes. Everything in one place.
                </p>
              </motion.div>

              {/* Collaborative workspace diagram - compact */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="flex flex-row items-center justify-center gap-4">
                  {/* Agent */}
                  <motion.div
                    className="relative"
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 }}
                  >
                    <div className="bg-white rounded-xl shadow-elegant p-4 space-y-2">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto flex items-center justify-center">
                        <Bot className="w-6 h-6 text-white" />
                      </div>
                      <p className="font-heading text-sm text-primary font-bold">Agent</p>
                    </div>
                  </motion.div>

                  {/* Arrow */}
                  <motion.div
                    className="relative flex items-center"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.8 }}
                  >
                    <ArrowRight className="w-8 h-8 text-secondary" />
                  </motion.div>

                  {/* Human Reviewer */}
                  <motion.div
                    className="relative"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1 }}
                  >
                    <div className="bg-white rounded-xl shadow-elegant p-4 space-y-2">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto flex items-center justify-center">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <p className="font-heading text-sm text-primary font-bold">Human</p>
                    </div>
                  </motion.div>

                  {/* Arrow */}
                  <motion.div
                    className="relative flex items-center"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 1.2 }}
                  >
                    <ArrowRight className="w-8 h-8 text-secondary" />
                  </motion.div>

                  {/* Knowledge Base */}
                  <motion.div
                    className="relative"
                    initial={{ opacity: 0, x: 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 1.4 }}
                  >
                    <div className="bg-neutral rounded-xl shadow-elegant p-4 space-y-2">
                      <div className="w-12 h-12 rounded-full bg-white mx-auto flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-primary" />
                      </div>
                      <p className="font-heading text-sm text-primary font-bold">KB</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
