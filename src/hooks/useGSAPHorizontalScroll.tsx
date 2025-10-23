import { useEffect, RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface IUseGSAPHorizontalScrollOptions {
  containerRef: RefObject<HTMLDivElement>;
  sectionsRef: RefObject<HTMLDivElement>;
  sectionCount: number;
  scrollDistance?: number;
  scrub?: number | boolean;
  onUpdate?: (progress: number) => void;
}

export const useGSAPHorizontalScroll = ({
  containerRef,
  sectionsRef,
  sectionCount,
  scrollDistance = 3000,
  scrub = 1,
  onUpdate
}: IUseGSAPHorizontalScrollOptions) => {
  useEffect(() => {
    if (!containerRef.current || !sectionsRef.current) return;

    const ctx = gsap.context(() => {
      const totalWidth = sectionsRef.current!.scrollWidth;
      const viewportWidth = window.innerWidth;
      const scrollAmount = totalWidth - viewportWidth;

      gsap.to(sectionsRef.current, {
        x: -scrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: scrub,
          start: "top top",
          end: `+=${scrollDistance}`,
          invalidateOnRefresh: true,
          markers: false,
          onUpdate: (self) => {
            if (onUpdate) {
              onUpdate(self.progress);
            }
          }
        }
      });
    }, containerRef);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [containerRef, sectionsRef, sectionCount, scrollDistance, scrub, onUpdate]);
};

export default useGSAPHorizontalScroll;
