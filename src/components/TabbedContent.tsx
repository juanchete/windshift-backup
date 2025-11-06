import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import {
  Calculator,
  Users,
  Globe,
  CheckCircle2
} from "lucide-react";
import whatYouGetBackground from "@/assets/what-you-get-background.png";
import { GSAPProgressBar } from "@/components/GSAPProgressBar";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const TabbedContent = () => {
  const ref = useRef(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  // ROI Calculator state
  const [dealSize, setDealSize] = useState([50]);
  const [timeline, setTimeline] = useState([8]);
  const [vendorCount, setVendorCount] = useState([5]);

  const timeSavings = Math.round((timeline[0] * vendorCount[0] * 0.4));
  const costSavings = Math.round((dealSize[0] * vendorCount[0] * 0.15));

  const sections = [
    { id: "roi", icon: Calculator, title: "ROI Calculator" },
    { id: "demo", icon: Users, title: "Get Started" },
    { id: "industries", icon: Globe, title: "Industry Expansion" },
  ];

  // GSAP Horizontal Scroll Setup
  useEffect(() => {
    if (!wrapperRef.current || !containerRef.current) return;

    const wrapper = wrapperRef.current;
    const container = containerRef.current;
    const sectionsArray = gsap.utils.toArray<HTMLElement>(".horizontal-section");

    const ctx = gsap.context(() => {
      // Main horizontal scroll animation
      const scrollTween = gsap.to(sectionsArray, {
        xPercent: -100 * (sectionsArray.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          pin: true,
          scrub: 1,
          end: () => `+=${container.offsetWidth}`,
          invalidateOnRefresh: true
        }
      });

      // Animate content inside each section
      sectionsArray.forEach((section) => {
        const animElements = section.querySelectorAll(".anim");

        if (animElements.length > 0) {
          gsap.from(animElements, {
            y: -130,
            opacity: 0,
            duration: 2,
            ease: "elastic.out(1, 0.5)",
            stagger: 0.1,
            scrollTrigger: {
              trigger: section,
              containerAnimation: scrollTween,
              start: "left center",
              toggleActions: "play none none reverse"
            }
          });
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="tabbed-content-scroll" className="relative bg-white overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 pointer-events-none"
        style={{ backgroundImage: `url(${whatYouGetBackground})` }}
      />

      {/* GSAP Progress Bar */}
      <GSAPProgressBar
        triggerId="tabbed-content-scroll"
        variant="light"
        position="top"
      />

      {/* Wrapper for GSAP pinning */}
      <div ref={wrapperRef} className="relative">
        {/* Container with sections */}
        <div ref={containerRef} className="flex" style={{ width: `${sections.length * 100}vw` }}>

          {/* Panel 3: Industry Expansion */}
          <div className="horizontal-section w-screen h-screen flex-shrink-0 px-2 sm:px-4 md:px-8 lg:px-12 py-2 sm:py-3 md:py-4 lg:py-6 flex items-center overflow-y-auto">
            <div className="max-w-5xl w-full mx-auto flex flex-col">
              <div className="text-center mb-2 sm:mb-3 md:mb-4 lg:mb-6 anim">
                <div className="flex items-center justify-center gap-1.5 sm:gap-2 md:gap-3 mb-1 sm:mb-1.5 md:mb-2">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-lg sm:rounded-xl bg-secondary/10 flex items-center justify-center">
                    <Globe className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-secondary" />
                  </div>
                  <h2 className="text-xs sm:text-sm md:text-base lg:text-xl xl:text-2xl text-primary leading-tight font-heading">
                    Aerospace-Grade Rigor. <span className="text-secondary">Built for Every Industry.</span>
                  </h2>
                </div>
                <p className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm text-muted-foreground max-w-3xl mx-auto leading-tight">
                  We're launching in aerospace because we know it deeply—but the platform is designed to scale across industries
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-1.5 sm:gap-2 md:gap-3 lg:gap-4 mb-2 sm:mb-3 md:mb-4 lg:mb-6 anim">
                <Card className="p-2 sm:p-3 md:p-4 lg:p-6 space-y-1 sm:space-y-1.5 md:space-y-2 shadow-elegant">
                  <h3 className="text-[11px] sm:text-xs md:text-sm lg:text-base xl:text-lg font-heading text-primary">
                    Why Aerospace First
                  </h3>
                  <ul className="space-y-1 sm:space-y-1.5 md:space-y-2 text-muted-foreground">
                    <li className="flex gap-1 sm:gap-1.5 md:gap-2 text-[9px] sm:text-[10px] md:text-xs lg:text-sm">
                      <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span><strong className="text-primary">Deep expertise:</strong> 25+ years in aerospace M&A, supply chain, and competitive intelligence</span>
                    </li>
                    <li className="flex gap-1 sm:gap-1.5 md:gap-2 text-[9px] sm:text-[10px] md:text-xs lg:text-sm">
                      <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span><strong className="text-primary">Toughest requirements:</strong> Complex regulations, global supply chains, technical depth forces robust architecture</span>
                    </li>
                    <li className="flex gap-1 sm:gap-1.5 md:gap-2 text-[9px] sm:text-[10px] md:text-xs lg:text-sm">
                      <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span><strong className="text-primary">Proven relationships:</strong> Established network across PE firms, primes, suppliers, and industry experts</span>
                    </li>
                  </ul>
                </Card>

                <Card className="p-2 sm:p-3 md:p-4 lg:p-6 space-y-1 sm:space-y-1.5 md:space-y-2 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-elegant">
                  <h3 className="text-[11px] sm:text-xs md:text-sm lg:text-base xl:text-lg font-heading text-primary">
                    Platform Advantages for Other Industries
                  </h3>
                  <ul className="space-y-1 sm:space-y-1.5 md:space-y-2 text-muted-foreground">
                    <li className="flex gap-1 sm:gap-1.5 md:gap-2 text-[9px] sm:text-[10px] md:text-xs lg:text-sm">
                      <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span><strong className="text-primary">Regulatory rigor:</strong> Built to handle complex compliance requirements</span>
                    </li>
                    <li className="flex gap-1 sm:gap-1.5 md:gap-2 text-[9px] sm:text-[10px] md:text-xs lg:text-sm">
                      <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span><strong className="text-primary">Technical depth:</strong> Handles complex technical documents and data structures</span>
                    </li>
                    <li className="flex gap-1 sm:gap-1.5 md:gap-2 text-[9px] sm:text-[10px] md:text-xs lg:text-sm">
                      <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span><strong className="text-primary">Global scale:</strong> Designed for international operations and multi-jurisdiction requirements</span>
                    </li>
                  </ul>
                </Card>
              </div>

              {/* Expansion Roadmap */}
              <Card className="p-2 sm:p-3 md:p-4 lg:p-6 space-y-1.5 sm:space-y-2 md:space-y-3 lg:space-y-4 anim">
                <h3 className="text-[11px] sm:text-xs md:text-sm lg:text-base xl:text-lg font-heading text-primary text-center">
                  Industry Expansion Roadmap
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5 sm:gap-2 md:gap-3 lg:gap-4">
                  <div className="space-y-0.5 sm:space-y-1 md:space-y-1.5">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto">
                      <span className="text-xs sm:text-sm md:text-base font-bold text-secondary">Q1</span>
                    </div>
                    <h4 className="font-semibold text-primary text-center text-[10px] sm:text-xs md:text-sm">Healthcare</h4>
                    <p className="text-[8px] sm:text-[9px] md:text-[10px] lg:text-xs text-muted-foreground text-center leading-tight">
                      Regulatory documents, clinical trial analysis, provider due diligence
                    </p>
                  </div>

                  <div className="space-y-0.5 sm:space-y-1 md:space-y-1.5">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto">
                      <span className="text-xs sm:text-sm md:text-base font-bold text-secondary">Q2</span>
                    </div>
                    <h4 className="font-semibold text-primary text-center text-[10px] sm:text-xs md:text-sm">Technology</h4>
                    <p className="text-[8px] sm:text-[9px] md:text-[10px] lg:text-xs text-muted-foreground text-center leading-tight">
                      IP analysis, competitive positioning, product roadmap assessment
                    </p>
                  </div>

                  <div className="space-y-0.5 sm:space-y-1 md:space-y-1.5">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto">
                      <span className="text-xs sm:text-sm md:text-base font-bold text-secondary">Q3</span>
                    </div>
                    <h4 className="font-semibold text-primary text-center text-[10px] sm:text-xs md:text-sm">Industrials</h4>
                    <p className="text-[8px] sm:text-[9px] md:text-[10px] lg:text-xs text-muted-foreground text-center leading-tight">
                      Supply chain mapping, manufacturing operations, quality systems
                    </p>
                  </div>

                  <div className="space-y-0.5 sm:space-y-1 md:space-y-1.5">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto">
                      <span className="text-xs sm:text-sm md:text-base font-bold text-secondary">Q4</span>
                    </div>
                    <h4 className="font-semibold text-primary text-center text-[10px] sm:text-xs md:text-sm">Financial Services</h4>
                    <p className="text-[8px] sm:text-[9px] md:text-[10px] lg:text-xs text-muted-foreground text-center leading-tight">
                      Transaction analysis, portfolio company assessment, regulatory review
                    </p>
                  </div>
                </div>

                <div className="pt-1.5 sm:pt-2 md:pt-3 lg:pt-4 border-t border-border text-center">
                  <p className="text-muted-foreground text-[9px] sm:text-[10px] md:text-xs lg:text-sm leading-tight">
                    <strong className="text-primary">Modular architecture means new industries require domain-specific datasets and agent training—not platform rebuilds.</strong> The core capabilities (Document Intelligence, Knowledge Base, Workspace) are industry-agnostic by design.
                  </p>
                </div>
              </Card>

              {/* Page Indicators */}
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                {sections.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1 sm:h-1.5 rounded-full transition-all ${
                      idx === 2
                        ? "w-4 sm:w-6 bg-primary"
                        : "w-1 sm:w-1.5 bg-primary/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Panel 2: ROI Calculator */}
          <div className="horizontal-section w-screen h-screen flex-shrink-0 px-3 sm:px-6 md:px-12 py-3 sm:py-6 md:py-8 flex items-center">
            <div className="max-w-5xl w-full mx-auto flex flex-col">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6 items-center">
                {/* Left content */}
                <div className="space-y-2 sm:space-y-3 md:space-y-4 anim">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3 md:mb-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl bg-secondary/10 flex items-center justify-center">
                      <Calculator className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-secondary" />
                    </div>
                    <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl text-primary leading-tight font-heading">
                      Calculate your <span className="text-secondary">savings</span>
                    </h2>
                  </div>

                  <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-tight">
                    See how WindShift reduces time and costs across your diligence workflow.
                  </p>

                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="flex items-start gap-2">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-secondary text-xs font-bold">✓</span>
                      </div>
                      <p className="text-xs sm:text-sm md:text-base text-muted-foreground">Reduce vendor coordination time by 40%</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-secondary text-xs font-bold">✓</span>
                      </div>
                      <p className="text-xs sm:text-sm md:text-base text-muted-foreground">Cut document processing from days to hours</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-secondary text-xs font-bold">✓</span>
                      </div>
                      <p className="text-xs sm:text-sm md:text-base text-muted-foreground">Lower operational costs by 15%</p>
                    </div>
                  </div>
                </div>

                {/* Right widget - ROI Calculator */}
                <Card className="bg-white p-3 sm:p-4 md:p-6 space-y-3 sm:space-y-4 shadow-elegant border-2 anim">
                  <h3 className="text-base sm:text-lg md:text-xl font-heading text-primary">ROI Calculator</h3>

                  <div className="space-y-3 sm:space-y-4">
                    <div className="space-y-1.5 sm:space-y-2">
                      <div className="flex justify-between">
                        <label className="text-xs sm:text-sm font-medium text-muted-foreground">Deal Size (M)</label>
                        <span className="text-xs sm:text-sm font-bold text-primary">${dealSize[0]}M</span>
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

                    <div className="space-y-1.5 sm:space-y-2">
                      <div className="flex justify-between">
                        <label className="text-xs sm:text-sm font-medium text-muted-foreground">Timeline (weeks)</label>
                        <span className="text-xs sm:text-sm font-bold text-primary">{timeline[0]} weeks</span>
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

                    <div className="space-y-1.5 sm:space-y-2">
                      <div className="flex justify-between">
                        <label className="text-xs sm:text-sm font-medium text-muted-foreground">Vendor Count</label>
                        <span className="text-xs sm:text-sm font-bold text-primary">{vendorCount[0]} vendors</span>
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

                  <div className="pt-3 sm:pt-4 border-t border-border space-y-2 sm:space-y-3">
                    <motion.div
                      className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-2 sm:p-3"
                      key={timeSavings}
                      initial={{ scale: 1 }}
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="text-xs sm:text-sm text-muted-foreground mb-0.5">Time Saved</p>
                      <p className="text-lg sm:text-xl md:text-2xl font-heading text-primary">{timeSavings} hours</p>
                    </motion.div>

                    <motion.div
                      className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-2 sm:p-3"
                      key={costSavings}
                      initial={{ scale: 1 }}
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="text-xs sm:text-sm text-muted-foreground mb-0.5">Cost Reduction</p>
                      <p className="text-lg sm:text-xl md:text-2xl font-heading text-primary">${costSavings}K</p>
                    </motion.div>
                  </div>
                </Card>
              </div>

              {/* Page Indicators */}
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                {sections.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1 sm:h-1.5 rounded-full transition-all ${
                      idx === 0
                        ? "w-4 sm:w-6 bg-primary"
                        : "w-1 sm:w-1.5 bg-primary/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Panel 3: Get Started */}
          <div className="horizontal-section w-screen h-screen flex-shrink-0 px-3 sm:px-6 md:px-12 py-3 sm:py-6 md:py-8 flex items-center">
            <div className="max-w-4xl w-full mx-auto flex flex-col">
              <div className="space-y-3 sm:space-y-4 md:space-y-6">
                <div className="text-center space-y-2 sm:space-y-3 md:space-y-4 anim">
                  <div className="flex items-center justify-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center">
                      <Users className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-accent" />
                    </div>
                    <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl text-primary leading-tight font-heading">
                      Start with a <span className="text-accent">structured demo.</span>
                    </h2>
                  </div>

                  <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
                    Get up and running quickly with our B2B SaaS platform. No complex setup required.
                  </p>
                </div>

                {/* Getting Started Process Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
                  <Card className="p-3 sm:p-4 space-y-2 sm:space-y-3 text-left shadow-elegant hover:shadow-hover transition-smooth anim">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-heading text-sm sm:text-base md:text-lg">
                      1
                    </div>
                    <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Book a Demo</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-tight">
                      Schedule a personalized walkthrough to see how WindShift fits your workflow.
                    </p>
                  </Card>

                  <Card className="p-3 sm:p-4 space-y-2 sm:space-y-3 text-left border-2 border-secondary shadow-hover anim">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-heading text-sm sm:text-base md:text-lg">
                      2
                    </div>
                    <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Quick Onboarding</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-tight">
                      Get your team up to speed with guided setup and intuitive workflows.
                    </p>
                  </Card>

                  <Card className="p-3 sm:p-4 space-y-2 sm:space-y-3 text-left shadow-elegant hover:shadow-hover transition-smooth anim">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-heading text-sm sm:text-base md:text-lg">
                      3
                    </div>
                    <h3 className="text-sm sm:text-base md:text-lg font-heading text-primary">Start Analyzing</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-tight">
                      Begin using WindShift immediately to accelerate your diligence process.
                    </p>
                  </Card>
                </div>

                <p className="text-center text-muted-foreground text-xs sm:text-sm pt-2 sm:pt-3 anim">
                  Most teams are productive within days, not weeks
                </p>
              </div>

              {/* Page Indicators */}
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                {sections.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1 sm:h-1.5 rounded-full transition-all ${
                      idx === 1
                        ? "w-4 sm:w-6 bg-primary"
                        : "w-1 sm:w-1.5 bg-primary/30"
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
