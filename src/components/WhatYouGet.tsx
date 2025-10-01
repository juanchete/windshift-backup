import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, TrendingUp, Users, Shield, ChevronLeft, ChevronRight } from "lucide-react";
import { SailShape } from "./SailShape";

const capabilities = [
  {
    icon: FileText,
    title: "Data & Docs",
    description: "Parse, normalize, retrieve with citations. Investment-grade document intelligence.",
    badge: "Available now",
    badgeVariant: "success" as const
  },
  {
    icon: TrendingUp,
    title: "Analysis & Insights",
    description: "Profiles, maps, scenarios, exports. Scalable competitive intelligence.",
    badge: "Available now / Private beta",
    badgeVariant: "mixed" as const
  },
  {
    icon: Users,
    title: "Expert & Data Network",
    description: "Source, schedule, pay, extract insight. End-to-end expert workflows.",
    badge: "Private beta",
    badgeVariant: "beta" as const
  },
  {
    icon: Shield,
    title: "Governance & Reporting",
    description: "Guardrails, approvals, IC-ready artifacts. Built-in quality control.",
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
      {/* Decorative sail shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* White sail - top left */}
        <div className="absolute -top-20 -left-20 w-[500px] h-[500px] opacity-10">
          <SailShape variant="white" opacity={0.1} rotation={-25} />
        </div>

        {/* Blue sail - bottom right */}
        <div className="absolute -bottom-20 -right-20 w-[600px] h-[600px] opacity-12">
          <SailShape variant="blue" opacity={0.12} rotation={20} />
        </div>

        {/* Small gradient sail - center */}
        <div className="absolute top-1/2 right-1/4 w-[350px] h-[350px] opacity-08">
          <SailShape variant="gradient" opacity={0.08} rotation={15} />
        </div>

        {/* Additional blue sail - top right */}
        <div className="absolute -top-10 -right-32 w-[450px] h-[450px] opacity-09">
          <SailShape variant="blue" opacity={0.09} rotation={-18} />
        </div>

        {/* White sail - bottom left */}
        <div className="absolute -bottom-32 -left-10 w-[400px] h-[400px] opacity-11">
          <SailShape variant="white" opacity={0.11} rotation={32} />
        </div>
      </div>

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
                    <Card className="h-full p-8 space-y-6 shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-2">
                      {/* Icon */}
                      <div className="w-16 h-16 rounded-xl bg-secondary/10 flex items-center justify-center">
                        <Icon className="w-8 h-8 text-secondary" />
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-2xl font-heading text-primary">
                        {capability.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-muted-foreground leading-relaxed">
                        {capability.description}
                      </p>
                      
                      {/* Badge */}
                      <Badge
                        className={
                          capability.badgeVariant === "success"
                            ? "bg-accent text-accent-foreground"
                            : capability.badgeVariant === "beta"
                            ? "bg-secondary text-white"
                            : "bg-gradient-to-r from-accent to-secondary text-white"
                        }
                      >
                        {capability.badge}
                      </Badge>
                      
                      {/* Learn more link */}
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
