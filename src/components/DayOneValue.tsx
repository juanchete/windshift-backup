import { useRef, useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import sailBackground from "@/assets/sail-background.png";
import { GSAPProgressBar } from "@/components/GSAPProgressBar";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const DayOneValue = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [dealSize, setDealSize] = useState([50]);
  const [timeline, setTimeline] = useState([8]);
  const [vendorCount, setVendorCount] = useState([5]);

  const timeSavings = Math.round((timeline[0] * vendorCount[0] * 0.4));
  const costSavings = Math.round((dealSize[0] * vendorCount[0] * 0.15));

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
    const sectionsArray = gsap.utils.toArray<HTMLElement>(".pilot-section");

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
        const headline = section.querySelector(".pilot-headline");
        const card = section.querySelector(".pilot-card");

        if (headline) {
          gsap.from(headline, {
            y: -100,
            opacity: 0,
            duration: 2,
            ease: "elastic.out(1, 0.5)",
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
            scale: 0.8,
            opacity: 0,
            duration: 1.5,
            ease: "back.out(1.7)",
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
        <div ref={containerRef} className="flex" style={{ width: `${sections.length * 100}vw` }}>
          <div className="pilot-section w-screen h-screen flex-shrink-0 px-4 sm:px-6 md:px-12 py-8 overflow-y-auto">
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

          <div className="pilot-section w-screen h-screen flex-shrink-0 px-4 sm:px-6 md:px-12 py-8 overflow-y-auto">
            <div className="max-w-4xl w-full mx-auto flex flex-col h-full justify-center">
              <div className="space-y-6 sm:space-y-8">
                <h2 className="text-3xl sm:text-4xl md:text-5xl text-white text-center font-heading">
                  ROI Calculator
                </h2>

                <Card className="pilot-card bg-white p-6 sm:p-8 md:p-10 space-y-6 shadow-elegant">
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <label className="text-sm sm:text-base font-body text-muted-foreground">Deal Size (M)</label>
                        <span className="text-sm sm:text-base font-bold text-primary">${dealSize[0]}M</span>
                      </div>
                      <Slider
                        value={dealSize}
                        onValueChange={setDealSize}
                        min={10}
                        max={500}
                        step={10}
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <label className="text-sm sm:text-base font-body text-muted-foreground">Timeline (weeks)</label>
                        <span className="text-sm sm:text-base font-bold text-primary">{timeline[0]} weeks</span>
                      </div>
                      <Slider
                        value={timeline}
                        onValueChange={setTimeline}
                        min={1}
                        max={24}
                        step={1}
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <label className="text-sm sm:text-base font-body text-muted-foreground">Vendor Count</label>
                        <span className="text-sm sm:text-base font-bold text-primary">{vendorCount[0]} vendors</span>
                      </div>
                      <Slider
                        value={vendorCount}
                        onValueChange={setVendorCount}
                        min={1}
                        max={15}
                        step={1}
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div className="pt-6 border-t border-border space-y-4">
                    <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 sm:p-6">
                      <p className="text-sm sm:text-base text-muted-foreground mb-1">Time Saved</p>
                      <p className="text-2xl sm:text-3xl md:text-4xl font-heading text-primary">{timeSavings} hours</p>
                    </div>

                    <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 sm:p-6">
                      <p className="text-sm sm:text-base text-muted-foreground mb-1">Cost Reduction</p>
                      <p className="text-2xl sm:text-3xl md:text-4xl font-heading text-primary">${costSavings}K</p>
                    </div>
                  </div>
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
