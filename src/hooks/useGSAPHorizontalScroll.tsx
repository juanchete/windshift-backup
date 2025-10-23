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
      const sections = gsap.utils.toArray<HTMLElement>(
        sectionsRef.current!.children
      );

      const scrollTween = gsap.to(sections, {
        xPercent: -100 * (sectionCount - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: scrub,
          end: `+=${scrollDistance}`,
          onUpdate: (self) => {
            if (onUpdate) {
              onUpdate(self.progress);
            }
          }
        }
      });

      return scrollTween;
    });

    return () => ctx.revert();
  }, [containerRef, sectionsRef, sectionCount, scrollDistance, scrub, onUpdate]);
};

export default useGSAPHorizontalScroll;
