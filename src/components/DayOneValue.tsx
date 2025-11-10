import { useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { ROICalculator } from "@/components/ROICalculator";
import sailBackground from "@/assets/sail-background.png";
import { GSAPProgressBar } from "@/components/GSAPProgressBar";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const DayOneValue = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const sections = [
    {
      id: "pilot",
      title: "Start with a scoped pilot",
      highlight: "pilot.",
    },
    {
      id: "roi",
      title: "ROI Calculator",
      subtitle: "See your potential savings",
    },
  ];

  useEffect(() => {
    if (!wrapperRef.current || !containerRef.current) return;

    const wrapper = wrapperRef.current;
    const container = containerRef.current;

    const ctx = gsap.context(() => {
      gsap.to(container, {
        x: () => -(container.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          pin: true,
          scrub: 1,
          end: () => `+=${container.scrollWidth - window.innerWidth}`,
          invalidateOnRefresh: true,
          anticipatePin: 1
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="day-one-value-scroll" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-secondary pointer-events-none" />

      <div
        className="absolute inset-0 bg-cover bg-center opacity-60 pointer-events-none"
        style={{ backgroundImage: `url(${sailBackground})` }}
      />

      <GSAPProgressBar
        triggerId="day-one-value-scroll"
        variant="dark"
        position="top"
      />

      <div ref={wrapperRef} className="relative">
        <div ref={containerRef} className="flex gap-6 sm:gap-8 md:gap-12 pl-[10vw]">
          <div className="pilot-section h-screen flex-shrink-0 px-4 sm:px-6 md:px-12 py-8 overflow-y-auto" style={{ width: 'calc(80vw - 3rem)' }}>
            <div className="max-w-4xl w-full mx-auto flex flex-col h-full justify-center">
              <div className="space-y-6 sm:space-y-8 text-white text-center">
                <h2 className="pilot-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight font-heading">
                  Start with a scoped <span className="text-accent">pilot.</span>
                </h2>

                <p className="text-lg sm:text-xl md:text-2xl text-neutral max-w-2xl mx-auto">
                  Bring a live deal or a proof dataset. We configure a lane and ship outputs fast.
                </p>
              </div>

              <div className="flex items-center justify-center gap-2 mt-8 sm:mt-12">
                {sections.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 sm:h-2 rounded-full transition-all ${
                      idx === 0
                        ? "w-6 sm:w-8 bg-white"
                        : "w-1.5 sm:w-2 bg-white/30"
                    }`}
                  />
                ))}
              </div>

              <div className="text-center mt-4 sm:mt-6 text-neutral text-xs sm:text-sm animate-pulse">
                <span className="hidden sm:inline">Scroll to calculate ROI →</span>
                <span className="sm:hidden">Swipe to calculate ROI →</span>
              </div>
            </div>
          </div>

          <div className="pilot-section h-screen flex-shrink-0 px-4 sm:px-6 md:px-12 py-8 overflow-y-auto" style={{ width: 'calc(80vw - 3rem)' }}>
            <div className="max-w-5xl w-full mx-auto flex flex-col h-full justify-center py-8">
              <div className="space-y-6 sm:space-y-8">
                <h2 className="text-3xl sm:text-4xl md:text-5xl text-white text-center font-heading">
                  WindShift Savings Calculator
                </h2>
                <p className="text-sm sm:text-base text-neutral text-center max-w-2xl mx-auto">
                  See your potential savings with WindShift's platform
                </p>

                <Card className="pilot-card bg-white p-6 sm:p-8 md:p-10 shadow-elegant max-h-[calc(100vh-16rem)] overflow-y-auto">
                  <ROICalculator />
                </Card>
              </div>

              <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
                {sections.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 sm:h-2 rounded-full transition-all ${
                      idx === 1
                        ? "w-6 sm:w-8 bg-white"
                        : "w-1.5 sm:w-2 bg-white/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
