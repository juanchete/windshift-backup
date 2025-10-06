import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Users, Database, FileText } from "lucide-react";
import whatYouGetBackground from "@/assets/what-you-get-background.png";
import { ScrollArrows } from "@/components/ScrollArrows";

const capabilities = [
  {
    icon: ShoppingCart,
    title: "WindShift Exchange",
    description: "Access external vendors and WindShift data sources. Seamlessly integrate third-party data and services into your workflow.",
    badge: "Available now",
    badgeVariant: "success" as const
  },
  {
    icon: Users,
    title: "WindShift Workspace",
    description: "Orchestrate workflows with agent teams and domain-specific tools. Collaborative intelligence at scale.",
    badge: "Available now",
    badgeVariant: "success" as const
  },
  {
    icon: Database,
    title: "Project Knowledge Base",
    description: "Centralized repository for documents and insights. Your institutional memory, always accessible.",
    badge: "Available now",
    badgeVariant: "success" as const
  },
  {
    icon: FileText,
    title: "Document Intelligence",
    description: "AI-powered document processing, collections management, and agentic retrieval. Extract insights automatically.",
    badge: "Available now",
    badgeVariant: "success" as const
  }
];

export const WhatYouGet = () => {
  const ref = useRef(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [currentPanel, setCurrentPanel] = useState(0);

  // Track scroll position to update current panel
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const panelWidth = container.clientWidth;
      const newPanel = Math.round(scrollLeft / panelWidth);
      setCurrentPanel(newPanel);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (direction: "prev" | "next") => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const panelWidth = container.clientWidth;
    const targetPanel = direction === "next" ? currentPanel + 1 : currentPanel - 1;

    container.scrollTo({
      left: targetPanel * panelWidth,
      behavior: "smooth"
    });
  };

  return (
    <section className="relative min-h-screen bg-white overflow-hidden">
      {/* Background image with sail shapes */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${whatYouGetBackground})` }}
      />

      {/* Header */}
      <div className="container mx-auto px-6 pt-16 pb-8 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto space-y-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl text-primary">What you get</h2>
          <p className="text-xl text-muted-foreground">
            Four core capabilities, all in one workspace
          </p>
        </motion.div>
      </div>

      {/* Horizontal Snap Scroll Container */}
      <div ref={ref} className="relative h-[calc(100vh-12rem)]">
        <ScrollArrows currentIndex={currentPanel} totalCount={capabilities.length} variant="light" onNavigate={handleNavigate} />

        <div
          ref={scrollContainerRef}
          className="h-full overflow-x-auto overflow-y-hidden scrollbar-hide snap-x snap-mandatory"
        >
          <div className="flex h-full">
            {capabilities.map((capability, capabilityIndex) => {
              const Icon = capability.icon;

              return (
                <motion.div
                  key={capability.title}
                  className="flex-shrink-0 w-screen h-full snap-center snap-always px-4 sm:px-6 md:px-12 py-8 overflow-y-auto"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: capabilityIndex * 0.1, duration: 0.6 }}
                >
                  <div className="max-w-4xl w-full mx-auto flex flex-col h-full justify-start sm:justify-center">
                    {/* Icon and Title Header */}
                    <div className="flex flex-col items-center text-center mb-6 sm:mb-8">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6">
                        <Icon className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-secondary" />
                      </div>
                      <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading text-primary mb-4">
                        {capability.title}
                      </h3>
                    </div>

                    {/* Content Card */}
                    <Card className="p-6 sm:p-8 md:p-10 space-y-6 shadow-elegant hover:shadow-hover transition-smooth">
                      {/* Description */}
                      <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed text-center">
                        {capability.description}
                      </p>

                      {/* Badge */}
                      <div className="flex justify-center">
                        <Badge
                          className={`${
                            capability.badgeVariant === "success"
                              ? "bg-gradient-to-r from-primary to-secondary text-white"
                              : capability.badgeVariant === "beta"
                              ? "bg-secondary text-white"
                              : "bg-gradient-to-r from-primary to-secondary text-white"
                          } px-4 py-2 text-sm sm:text-base`}
                        >
                          {capability.badge}
                        </Badge>
                      </div>

                      {/* Learn more link */}
                      <div className="flex justify-center pt-4">
                        <button className="text-secondary font-body font-bold text-base sm:text-lg flex items-center gap-2 hover:gap-3 transition-smooth">
                          Learn more →
                        </button>
                      </div>
                    </Card>

                    {/* Page Indicators */}
                    <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
                      {capabilities.map((_, idx) => (
                        <div
                          key={idx}
                          className={`h-1.5 sm:h-2 rounded-full transition-all ${
                            idx === capabilityIndex
                              ? "w-6 sm:w-8 bg-primary"
                              : "w-1.5 sm:w-2 bg-primary/30"
                          }`}
                        />
                      ))}
                    </div>

                    {/* Scroll Hint */}
                    {capabilityIndex === 0 && (
                      <div className="text-center mt-4 sm:mt-6 text-muted-foreground text-xs sm:text-sm animate-pulse">
                        <span className="hidden sm:inline">Scroll horizontally →</span>
                        <span className="sm:hidden">Swipe horizontally →</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
