import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Users, Database, FileText, ChevronLeft, ChevronRight } from "lucide-react";
import whatYouGetBackground from "@/assets/what-you-get-background.png";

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
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % capabilities.length);
  };
  
  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + capabilities.length) % capabilities.length);
  };
  
  return (
    <section ref={ref} className="relative min-h-screen flex items-center bg-white overflow-hidden">
      {/* Background image with sail shapes */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${whatYouGetBackground})` }}
      />

      <div className="container mx-auto px-6 py-32 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl text-primary">What you get</h2>
          <p className="text-xl text-muted-foreground">
            Four core capabilities, all in one workspace
          </p>
        </motion.div>
        
        {/* Carousel */}
        <div className="relative max-w-6xl mx-auto">
          {/* Cards container */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{ x: `calc(-${currentIndex * 100}% - ${currentIndex * 1.5}rem)` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {capabilities.map((capability, index) => {
                const Icon = capability.icon;
                return (
                  <motion.div
                    key={capability.title}
                    className="min-w-full md:min-w-[calc(50%-0.75rem)] lg:min-w-[calc(33.333%-1rem)]"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2 + index * 0.1 }}
                  >
                    <Card className="h-full p-8 flex flex-col shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-2">
                      {/* Icon */}
                      <div className="w-16 h-16 rounded-xl bg-secondary/10 flex items-center justify-center mb-6">
                        <Icon className="w-8 h-8 text-secondary" />
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl font-heading text-primary mb-6">
                        {capability.title}
                      </h3>

                      {/* Description */}
                      <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                        {capability.description}
                      </p>

                      {/* Badge */}
                      <Badge
                        className={`mb-6 w-fit ${
                          capability.badgeVariant === "success"
                            ? "bg-gradient-to-r from-primary to-secondary text-white"
                            : capability.badgeVariant === "beta"
                            ? "bg-secondary text-white"
                            : "bg-gradient-to-r from-primary to-secondary text-white"
                        }`}
                      >
                        {capability.badge}
                      </Badge>

                      {/* Learn more link - pushed to bottom */}
                      <button className="text-secondary font-body font-bold flex items-center gap-2 hover:gap-3 transition-smooth">
                        Learn more →
                      </button>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
          
          {/* Navigation buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            {/* Dot indicators */}
            <div className="flex items-center gap-2">
              {capabilities.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-smooth ${
                    index === currentIndex ? "bg-primary w-8" : "bg-border"
                  }`}
                />
              ))}
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
