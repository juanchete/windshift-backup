import { useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Users, Database, FileText } from "lucide-react";
import whatYouGetBackground from "@/assets/what-you-get-background.png";
import { GSAPProgressBar } from "@/components/GSAPProgressBar";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrapperRef.current || !containerRef.current) return;

    const wrapper = wrapperRef.current;
    const sectionsArray = gsap.utils.toArray<HTMLElement>(".capability-section");

    const ctx = gsap.context(() => {
      const scrollTween = gsap.to(sectionsArray, {
        xPercent: -100 * (sectionsArray.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          pin: true,
          scrub: 1,
          end: () => `+=${containerRef.current!.offsetWidth}`,
          invalidateOnRefresh: true
        }
      });

      sectionsArray.forEach((section) => {
        const icon = section.querySelector(".capability-icon");
        const badge = section.querySelector(".capability-badge");
        const card = section.querySelector(".capability-card");

        if (icon) {
          gsap.from(icon, {
            rotation: -180,
            scale: 0.5,
            duration: 1.5,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: section,
              containerAnimation: scrollTween,
              start: "left center",
              toggleActions: "play none none reverse"
            }
          });
        }

        if (badge) {
          gsap.from(badge, {
            x: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              containerAnimation: scrollTween,
              start: "left center",
              toggleActions: "play none none reverse"
            }
          });
        }

        if (card) {
          gsap.from(card, {
            y: 80,
            opacity: 0,
            duration: 1.5,
            ease: "elastic.out(1, 0.5)",
            scrollTrigger: {
              trigger: section,
              containerAnimation: scrollTween,
              start: "left 60%",
              toggleActions: "play none none reverse"
            }
          });
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="what-you-get-scroll" className="relative bg-white overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 pointer-events-none"
        style={{ backgroundImage: `url(${whatYouGetBackground})` }}
      />

      <GSAPProgressBar
        triggerId="what-you-get-scroll"
        variant="light"
        position="top"
      />

      <div className="container mx-auto px-6 pt-16 pb-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-4xl md:text-6xl text-primary">What you get</h2>
          <p className="text-xl text-muted-foreground">
            Four core capabilities, all in one workspace
          </p>
        </div>
      </div>

      <div ref={wrapperRef} className="relative">
        <div ref={containerRef} className="flex" style={{ width: `${capabilities.length * 100}vw` }}>
          {capabilities.map((capability, capabilityIndex) => {
            const Icon = capability.icon;

            return (
              <div
                key={capability.title}
                className="capability-section w-screen h-screen flex-shrink-0 px-4 sm:px-6 md:px-12 py-8 overflow-y-auto"
              >
                <div className="max-w-4xl w-full mx-auto flex flex-col h-full justify-center">
                  <div className="flex flex-col items-center text-center mb-6 sm:mb-8">
                    <div className="capability-icon w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6">
                      <Icon className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-secondary" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading text-primary mb-4">
                      {capability.title}
                    </h3>
                  </div>

                  <Card className="capability-card p-6 sm:p-8 md:p-10 space-y-6 shadow-elegant hover:shadow-hover transition-smooth">
                    <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed text-center">
                      {capability.description}
                    </p>

                    <div className="flex justify-center">
                      <Badge
                        className="capability-badge bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 text-sm sm:text-base"
                      >
                        {capability.badge}
                      </Badge>
                    </div>

                    <div className="flex justify-center pt-4">
                      <button className="text-secondary font-body font-bold text-base sm:text-lg flex items-center gap-2 hover:gap-3 transition-smooth">
                        Learn more →
                      </button>
                    </div>
                  </Card>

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

                  {capabilityIndex === 0 && (
                    <div className="text-center mt-4 sm:mt-6 text-muted-foreground text-xs sm:text-sm animate-pulse">
                      <span className="hidden sm:inline">Scroll to explore →</span>
                      <span className="sm:hidden">Swipe to explore →</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
