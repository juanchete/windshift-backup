import { useRef, useState, useCallback, useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArrows } from "@/components/ScrollArrows";
import { PlatformDiagram } from "@/components/PlatformDiagram";
import { LayerDiagram } from "@/components/LayerDiagram";
import {
  Bot,
  Database,
  FileText,
  Shield,
  CheckCircle2,
  Workflow,
  Brain,
  Globe,
  Code,
} from "lucide-react";
import solutionBackground from "@/assets/solution-background.png";
import heroSailBackground from "@/assets/hero-sail-background.png";
import { ParticleSystem } from "@/components/ParticleSystem";
import { useGSAPHorizontalScroll } from "@/hooks/useGSAPHorizontalScroll";
import { motion, AnimatePresence } from "framer-motion";

const platformSections = [
  {
    id: "architecture",
    title: "How It Works",
    subtitle: "The Architecture",
    icon: Brain,
  },
  {
    id: "command-center",
    title: "Project Command Center",
    subtitle: "Secure Collaboration with Complete Oversight",
    icon: Shield,
  },
  {
    id: "exchange",
    title: "Exchange",
    subtitle: "Gateway for Experts, Data, Tools and Services",
    icon: Globe,
  },
  {
    id: "workspace-orchestration",
    title: "Workspace - Orchestration Layer",
    subtitle: "Coordinates agents, applies QA, records lineage",
    icon: Workflow,
  },
  {
    id: "workspace-agents",
    title: "Workspace - Agent Teams",
    subtitle: "Specialized agents for diligence workflows",
    icon: Bot,
  },
  {
    id: "workspace-tools",
    title: "Workspace - Domain Tools",
    subtitle: "Professional utilities for research and analysis",
    icon: Code,
  },
  {
    id: "knowledge-base",
    title: "Project Knowledge Base",
    subtitle: "Institutional Memory Engine",
    icon: Database,
  },
  {
    id: "document-intelligence",
    title: "Document Intelligence",
    subtitle: "The Foundation Layer - AI That Understands Your Documents",
    icon: FileText,
  },
];

export default function Platform() {
  const location = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);
  const [currentPanel, setCurrentPanel] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollStart, setScrollStart] = useState(0);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' && window.innerWidth < 768);

  const totalPanels = platformSections.length;

  // Detect mobile viewport
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll to top when component mounts or route changes
  // Using useLayoutEffect to run before paint and before GSAP initializes
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    // Also scroll after a brief delay to ensure GSAP has initialized
    const timeoutId = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [location.pathname]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX);
    setScrollStart(window.scrollY);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX;
    const walk = (startX - x) * 2; // Multiply for faster scrolling
    window.scrollTo({ top: scrollStart + walk, behavior: "auto" });
  }, [isDragging, startX, scrollStart]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    setIsDragging(true);
    setStartX(e.touches[0].pageX);
    setScrollStart(window.scrollY);
  };

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging || !containerRef.current) return;
    const x = e.touches[0].pageX;
    const walk = (startX - x) * 4; // Multiply for faster scrolling
    window.scrollTo({ top: scrollStart + walk, behavior: "auto" });
  }, [isDragging, startX, scrollStart]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("touchmove", handleTouchMove);
      document.addEventListener("touchend", handleTouchEnd);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
        document.removeEventListener("touchmove", handleTouchMove);
        document.removeEventListener("touchend", handleTouchEnd);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd]);

  const handleProgressUpdate = useCallback((progress: number) => {
    const newPanel = Math.round(progress * (totalPanels - 1));
    setCurrentPanel(newPanel);
  }, [totalPanels]);

  useGSAPHorizontalScroll({
    containerRef,
    sectionsRef,
    sectionCount: totalPanels,
    scrollDistance: 4000,
    scrub: 1.5,
    onUpdate: handleProgressUpdate
  });

  const handleNavigate = (direction: "prev" | "next") => {
    if (!containerRef.current) return;

    const targetPanel = direction === "next" ? currentPanel + 1 : currentPanel - 1;

    // Clamp targetPanel to valid range
    const clampedPanel = Math.max(0, Math.min(targetPanel, totalPanels - 1));

    // Calculate scroll position relative to container
    const scrollDistance = 4000;
    const scrollAmount = (clampedPanel / (totalPanels - 1)) * scrollDistance;

    // Get the container's position from the top of the page
    const containerTop = containerRef.current.getBoundingClientRect().top + window.scrollY;

    // Target scroll is container start position plus the scroll amount within the horizontal section
    const targetScrollTop = containerTop + scrollAmount;

    window.scrollTo({
      top: targetScrollTop,
      behavior: "smooth"
    });
  };

  return (
    <>
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative min-h-[50vh] flex items-center bg-primary overflow-hidden">
          <ParticleSystem count={isMobile ? 15 : 40} />
          <div
            className="absolute inset-0 bg-cover bg-center opacity-50"
            style={{ backgroundImage: `url(${heroSailBackground})` }}
          />

          <div className="container mx-auto px-6 py-24 relative z-10">
            <div className="text-center max-w-4xl mx-auto space-y-8">
              <h1 className="text-4xl md:text-6xl text-primary-foreground leading-tight font-heading">
                The Platform
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground">
                A unified workspace for full-scope diligence — from intake to IC-ready outputs
              </p>
            </div>
          </div>
        </section>

        {/* Horizontal Scroll Content */}
        <section ref={containerRef} className="relative min-h-screen bg-white overflow-hidden">
          {/* Background image - only load on desktop for performance */}
          {!isMobile && (
            <div
              className="absolute inset-0 bg-cover bg-center opacity-20"
              style={{ backgroundImage: `url(${solutionBackground})` }}
            />
          )}

          {/* Fixed Layer Diagram at Top - Only sticky on desktop (lg and up), no animation on mobile for performance */}
          {!isMobile && (
            <AnimatePresence>
              {currentPanel > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -30 }}
                  transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                  className="hidden lg:block relative lg:sticky lg:top-[60px] z-20 bg-white py-4 md:py-2 border-b border-gray-200 shadow-sm overflow-visible"
                >
                  <div className="container mx-auto px-6">
                    <div className="flex justify-center py-2">
                      <LayerDiagram
                        highlightedLayer={
                          platformSections[currentPanel]?.id === "command-center" ? "command-center" :
                          platformSections[currentPanel]?.id === "exchange" ? "exchange" :
                          platformSections[currentPanel]?.id.startsWith("workspace") ? "workspace" :
                          platformSections[currentPanel]?.id === "knowledge-base" ? "knowledge-base" :
                          platformSections[currentPanel]?.id === "document-intelligence" ? "document-intelligence" :
                          "command-center"
                        }
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}

          <ScrollArrows currentIndex={currentPanel} totalCount={totalPanels} variant="light" onNavigate={handleNavigate} />

          <div className="relative z-10 min-h-screen overflow-hidden">
            {/* Gradient overlays - simplified on mobile for performance */}
            <div
              className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 md:w-48 lg:w-64 xl:w-80 z-10 pointer-events-none"
              style={{
                background: 'linear-gradient(to right, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 100%)',
              }}
            />
            <div
              className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 md:w-48 lg:w-64 xl:w-80 z-10 pointer-events-none hidden md:block"
              style={{
                backdropFilter: 'blur(6px) saturate(180%)',
                WebkitBackdropFilter: 'blur(6px) saturate(180%)',
              }}
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 md:w-48 lg:w-64 xl:w-80 z-10 pointer-events-none"
              style={{
                background: 'linear-gradient(to left, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 100%)',
              }}
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 md:w-48 lg:w-64 xl:w-80 z-10 pointer-events-none hidden md:block"
              style={{
                backdropFilter: 'blur(6px) saturate(180%)',
                WebkitBackdropFilter: 'blur(6px) saturate(180%)',
              }}
            />
            <div
              ref={sectionsRef}
              className="flex gap-16 sm:gap-20 md:gap-24 lg:gap-32 min-h-screen cursor-grab active:cursor-grabbing select-none"
              style={{
                touchAction: 'none',
                willChange: 'transform',
                transform: 'translateZ(0)',
                backfaceVisibility: 'hidden'
              }}
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
            >
              {/* Starting spacer panel */}
              <div className="flex-shrink-0 w-[10vw] sm:w-[15vw] md:w-[20vw] h-screen" />

              {platformSections.map((section, sectionIndex) => {
                  const SectionIcon = section.icon;

                  return (
                    <div
                      key={section.id}
                      className="flex-shrink-0 w-[70vw] sm:w-[65vw] md:w-[60vw] lg:w-[55vw] min-h-screen px-3 sm:px-6 md:px-12 pt-16 sm:pt-20 md:pt-24 pb-8 sm:pb-12 flex items-start"
                    >
                      <div className="max-w-6xl w-full mx-auto flex flex-col">
                        {/* Section Header */}
                        <div className="flex flex-col items-center justify-center mb-2 sm:mb-4 pt-4">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mb-2 sm:mb-3">
                            <SectionIcon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-primary" />
                          </div>
                          <div className="text-center">
                            <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl text-primary font-heading leading-tight">
                              {section.title}
                            </h2>
                            {section.subtitle && (
                              <p className="text-xs sm:text-sm md:text-base text-muted-foreground mt-1 leading-tight">
                                {section.subtitle}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Section Content */}
                        {section.id === "architecture" && (
                          <div className="space-y-1 sm:space-y-2">
                            {/* Desktop: Animated transition */}
                            <motion.div
                              className="hidden lg:block"
                              initial={{ opacity: 1, scale: 1, y: 0 }}
                              animate={{
                                opacity: currentPanel === 0 ? 1 : 0,
                                scale: currentPanel === 0 ? 1 : 0.7,
                                y: currentPanel === 0 ? 0 : -100
                              }}
                              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                            >
                              <PlatformDiagram />
                            </motion.div>
                            {/* Mobile: No animation */}
                            <div className="lg:hidden">
                              <PlatformDiagram />
                            </div>
                          </div>
                        )}

                        {section.id === "exchange" && (
                          <div className="space-y-2 sm:space-y-3">
                            {/* Spacer to match badge height in document-intelligence section - Only on larger screens */}
                            <div className="hidden md:block text-center mb-2 md:h-[28px] lg:h-[32px]"></div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                              {/* External Vendors */}
                              <Card className="p-3 sm:p-4 space-y-2 shadow-elegant hover:shadow-hover transition-smooth">
                                <div className="flex items-center justify-between">
                                  <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">External Vendors</h3>
                                  <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30 text-xs px-1.5 py-0.5">
                                    Preview
                                  </Badge>
                                </div>
                                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Experts, data, tools and services in one flow</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Compare providers, schedule calls, route insights</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Metric: Days shaved off sourcing</span>
                                  </li>
                                </ul>
                                <p className="text-[10px] sm:text-xs italic text-muted-foreground leading-tight">
                                  Streamline vendor landscape with transparent pricing.
                                </p>
                              </Card>

                              {/* WindShift Data */}
                              <Card className="p-3 sm:p-4 space-y-2 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant hover:shadow-hover transition-smooth">
                                <div className="flex items-center justify-between">
                                  <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">WindShift Data</h3>
                                  <Badge className="bg-gradient-to-r from-primary to-secondary text-white text-xs px-1.5 py-0.5">
                                    ✓ Available
                                  </Badge>
                                </div>
                                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Proprietary aviation and supply-chain datasets</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Conversational analytics - chat with databases</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Metric: Minutes for data queries</span>
                                  </li>
                                </ul>
                                <p className="text-[10px] sm:text-xs italic text-muted-foreground leading-tight">
                                  First-party datasets powered by conversational AI
                                </p>
                              </Card>
                            </div>
                          </div>
                        )}

                        {section.id === "workspace-orchestration" && (
                          <div className="space-y-2 sm:space-y-3">
                            {/* Spacer to match badge height in document-intelligence section - Only on larger screens */}
                            <div className="hidden md:block text-center mb-2 md:h-[28px] lg:h-[32px]"></div>

                            <Card className="p-4 sm:p-6 space-y-3 sm:space-y-4 shadow-elegant">
                              <div>
                                <h3 className="text-base sm:text-lg md:text-xl font-heading text-primary mb-1">Level 1 - Orchestration</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground">Plan, route, verify</p>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                                <div className="space-y-1">
                                  <h4 className="text-sm sm:text-base font-semibold text-primary">Conductor</h4>
                                  <p className="text-xs sm:text-sm text-primary/70">Coordinates teams</p>
                                </div>
                                <div className="space-y-1">
                                  <h4 className="text-sm sm:text-base font-semibold text-primary">Arbiter</h4>
                                  <p className="text-xs sm:text-sm text-primary/70">Quality control</p>
                                </div>
                                <div className="space-y-1">
                                  <h4 className="text-sm sm:text-base font-semibold text-primary">Archivist</h4>
                                  <p className="text-xs sm:text-sm text-primary/70">KB lineage</p>
                                </div>
                              </div>

                              <p className="text-xs sm:text-sm text-muted-foreground italic">
                                Orchestrator coordinates agent runs, applies QA, records lineage.
                              </p>
                            </Card>
                          </div>
                        )}

                        {section.id === "workspace-agents" && (
                          <div className="space-y-2 sm:space-y-3">
                            <div className="text-center mb-1">
                              <Badge className="bg-primary text-white text-xs px-2 py-0.5 rounded-full">
                                Profiler Available
                              </Badge>
                            </div>

                            <Card className="p-3 sm:p-4 space-y-2 sm:space-y-3 shadow-elegant">
                              <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Level 2 - Agent Teams</h3>

                              <div className="text-center">
                                <p className="text-xs sm:text-sm font-bold text-primary leading-tight">Same-day</p>
                                <p className="text-[10px] sm:text-xs text-primary/70">competitive profiles</p>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 sm:gap-2">
                                <Card className="p-2 sm:p-2.5 space-y-0.5 bg-white shadow-sm">
                                  <h4 className="text-xs sm:text-sm font-semibold text-primary">Rainmaker</h4>
                                  <p className="text-[10px] sm:text-xs text-primary/70">Lead gen</p>
                                </Card>

                                <Card className="p-2 sm:p-2.5 space-y-0.5 bg-white shadow-sm">
                                  <h4 className="text-xs sm:text-sm font-semibold text-primary">Surveyor</h4>
                                  <p className="text-[10px] sm:text-xs text-primary/70">Market</p>
                                </Card>

                                <Card className="p-2 sm:p-2.5 space-y-0.5 bg-gradient-to-br from-secondary/10 to-accent/10 shadow-sm border-2 border-secondary">
                                  <h4 className="text-xs sm:text-sm font-semibold text-primary">Profiler ✓</h4>
                                  <p className="text-[10px] sm:text-xs text-primary/70">Profiles</p>
                                </Card>

                                <Card className="p-2 sm:p-2.5 space-y-0.5 bg-white shadow-sm">
                                  <h4 className="text-xs sm:text-sm font-semibold text-primary">Sounder</h4>
                                  <p className="text-[10px] sm:text-xs text-primary/70">Voice</p>
                                </Card>

                                <Card className="p-2 sm:p-2.5 space-y-0.5 bg-white shadow-sm">
                                  <h4 className="text-xs sm:text-sm font-semibold text-primary">Oracle</h4>
                                  <p className="text-[10px] sm:text-xs text-primary/70">Financial</p>
                                </Card>

                                <Card className="p-2 sm:p-2.5 space-y-0.5 bg-white shadow-sm">
                                  <h4 className="text-xs sm:text-sm font-semibold text-primary">Alchemist</h4>
                                  <p className="text-[10px] sm:text-xs text-primary/70">Synergies</p>
                                </Card>
                              </div>

                              <p className="text-[10px] sm:text-xs text-muted-foreground italic">
                                Specialized agents for diligence. Profiler available at launch.
                              </p>
                            </Card>
                          </div>
                        )}

                        {section.id === "workspace-tools" && (
                          <div className="space-y-2 sm:space-y-3">
                            <div className="text-center mb-2">
                              <Badge className="bg-primary text-white text-xs sm:text-sm px-3 py-1 rounded-full">
                                Deep Research
                              </Badge>
                            </div>

                            <Card className="p-4 sm:p-6 space-y-3 sm:space-y-4 shadow-elegant">
                              <h3 className="text-base sm:text-lg md:text-xl font-heading text-primary">Level 3 - Tools</h3>

                              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3">
                                <div className="p-2 sm:p-3 bg-gray-50 rounded text-center">
                                  <p className="text-xs sm:text-sm text-primary">Web</p>
                                </div>

                                <div className="p-2 sm:p-3 bg-gradient-to-br from-secondary/10 to-accent/10 rounded text-center border-2 border-secondary">
                                  <p className="text-xs sm:text-sm text-primary font-semibold">Research ✓</p>
                                </div>

                                <div className="p-2 sm:p-3 bg-gray-50 rounded text-center">
                                  <p className="text-xs sm:text-sm text-primary">Search</p>
                                </div>

                                <div className="p-2 sm:p-3 bg-gray-50 rounded text-center">
                                  <p className="text-xs sm:text-sm text-primary">Survey</p>
                                </div>

                                <div className="p-2 sm:p-3 bg-gray-50 rounded text-center">
                                  <p className="text-xs sm:text-sm text-primary">XLS</p>
                                </div>

                                <div className="p-2 sm:p-3 bg-gray-50 rounded text-center">
                                  <p className="text-xs sm:text-sm text-primary">Contract</p>
                                </div>

                                <div className="p-2 sm:p-3 bg-gray-50 rounded text-center">
                                  <p className="text-xs sm:text-sm text-primary">Data</p>
                                </div>

                                <div className="p-2 sm:p-3 bg-gray-50 rounded text-center">
                                  <p className="text-xs sm:text-sm text-primary">Bench</p>
                                </div>

                                <div className="p-2 sm:p-3 bg-gray-50 rounded text-center">
                                  <p className="text-xs sm:text-sm text-primary">Visual</p>
                                </div>

                                <div className="p-2 sm:p-3 bg-gray-50 rounded text-center">
                                  <p className="text-xs sm:text-sm text-primary">PPT</p>
                                </div>
                              </div>

                              <p className="text-xs sm:text-sm text-muted-foreground italic">
                                Professional utilities for research, analysis, deliverables.
                              </p>
                            </Card>
                          </div>
                        )}

                        {section.id === "knowledge-base" && (
                          <div className="space-y-2 sm:space-y-3">
                            {/* Spacer to match badge height in document-intelligence section - Only on larger screens */}
                            <div className="hidden md:block text-center mb-2 md:h-[28px] lg:h-[32px]"></div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                              {/* Custom Knowledge Graph */}
                              <Card className="p-3 sm:p-4 space-y-2 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Custom Knowledge Graph</h3>
                                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Facts point back to source documents with full lineage</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Graph RAG enables querying across full context</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Metric: 60-80% faster answering questions</span>
                                  </li>
                                </ul>
                                <p className="text-[10px] sm:text-xs italic text-muted-foreground leading-tight">
                                  Query the complete analytical journey, not just final deliverables.
                                </p>
                              </Card>

                              {/* Insight Archivist */}
                              <Card className="p-3 sm:p-4 space-y-2 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Insight Archivist</h3>
                                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Distills non-proprietary patterns and best practices</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Reusable across future projects</span>
                                  </li>
                                </ul>
                                <p className="text-[10px] sm:text-xs italic text-muted-foreground leading-tight">
                                  Lessons learned compound - frameworks become templates for future work
                                </p>
                              </Card>
                            </div>
                          </div>
                        )}

                        {section.id === "document-intelligence" && (
                          <div className="space-y-2 sm:space-y-3">
                            <div className="text-center mb-2">
                              <Badge className="bg-gradient-to-r from-primary to-secondary text-white text-xs sm:text-sm px-3 py-1">
                                ✓ All Features Operational at Launch
                              </Badge>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                              {/* Smart Processing */}
                              <Card className="p-3 sm:p-4 space-y-2 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Smart Processing</h3>
                                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Vision-enabled pipeline understands complex documents</span>
                                  </li>
                                </ul>
                                <p className="text-[10px] sm:text-xs italic text-muted-foreground leading-tight">
                                  Layout-aware parsing extracts structured data from CIMs, financials, contracts.
                                </p>
                              </Card>

                              {/* Collections Management */}
                              <Card className="p-3 sm:p-4 space-y-2 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Collections</h3>
                                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Organize documents by deal, theme, or chronology</span>
                                  </li>
                                </ul>
                                <p className="text-[10px] sm:text-xs italic text-muted-foreground leading-tight">
                                  Curate project-specific collections that feed agent workflows.
                                </p>
                              </Card>

                              {/* Agentic Retrieval */}
                              <Card className="p-3 sm:p-4 space-y-2 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Agentic Retrieval</h3>
                                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Query entire library instantly</span>
                                  </li>
                                  <li className="flex gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0 mt-0.5" />
                                    <span>Metric: Hours → minutes for questions</span>
                                  </li>
                                </ul>
                                <p className="text-[10px] sm:text-xs italic text-muted-foreground leading-tight">
                                  "Needle in haystack" search with full source traceability.
                                </p>
                              </Card>
                            </div>
                          </div>
                        )}

                        {section.id === "command-center" && (
                          <div className="space-y-2 sm:space-y-3">
                            {/* Spacer to match badge height in document-intelligence section - Only on larger screens */}
                            <div className="hidden md:block text-center mb-2 md:h-[28px] lg:h-[32px]"></div>

                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                              <Card className="p-3 sm:p-4 space-y-1.5 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Project Collections</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground">
                                  Organize work by deal, team, or theme
                                </p>
                              </Card>

                              <Card className="p-3 sm:p-4 space-y-1.5 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Progress Tracking</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground">
                                  Real-time visibility into team and agent activity
                                </p>
                              </Card>

                              <Card className="p-3 sm:p-4 space-y-1.5 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Role-Based Access</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground">
                                  Chinese walls between projects
                                </p>
                              </Card>

                              <Card className="p-3 sm:p-4 space-y-1.5 shadow-elegant hover:shadow-hover transition-smooth">
                                <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Activity Tracking</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground">
                                  Auto-logs human and agent activity
                                </p>
                              </Card>
                            </div>
                          </div>
                        )}

                        {/* Page Indicators */}
                        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                          {platformSections.map((_, idx) => (
                            <div
                              key={idx}
                              className={`h-1 sm:h-1.5 rounded-full transition-all ${
                                idx === sectionIndex
                                  ? "w-4 sm:w-6 bg-primary"
                                  : "w-1 sm:w-1.5 bg-primary/30"
                              }`}
                            />
                          ))}
                        </div>

                        {/* Scroll Hint */}
                        {sectionIndex === 0 && (
                          <div className="text-center mt-2 sm:mt-3 text-muted-foreground text-xs animate-pulse">
                            <span className="hidden sm:inline">Scroll horizontally →</span>
                            <span className="sm:hidden">Swipe horizontally →</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

              {/* Ending spacer panel */}
              <div className="flex-shrink-0 w-[10vw] sm:w-[15vw] md:w-[20vw] h-screen" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
