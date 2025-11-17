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
  enabled?: boolean;
}

export const useGSAPHorizontalScroll = ({
  containerRef,
  sectionsRef,
  sectionCount,
  scrollDistance = 3000,
  scrub = 1,
  onUpdate,
  enabled = true
}: IUseGSAPHorizontalScrollOptions) => {
  useEffect(() => {
    if (!enabled || !containerRef.current || !sectionsRef.current) return;

    // Ensure we start at top before GSAP initializes
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const ctx = gsap.context(() => {
      const totalWidth = sectionsRef.current!.scrollWidth;
      const viewportWidth = window.innerWidth;
      const scrollAmount = totalWidth - viewportWidth;

      const isMobile = viewportWidth < 768;
      const isTablet = viewportWidth >= 768 && viewportWidth < 1024;

      // Calcular la distancia de scroll basada en el ancho total y número de secciones
      // Reduced multiplier for smoother mobile experience
      const calculatedDistance = scrollAmount * (isMobile ? 1.2 : isTablet ? 1.5 : 1.5);
      const responsiveScrollDistance = Math.max(calculatedDistance, isMobile ? 1500 : isTablet ? 3000 : scrollDistance);
      // Increased scrub for much smoother mobile scrolling (higher = smoother/slower)
      // Mobile: 5 for buttery smooth scroll, Tablet: 3, Desktop: default
      const responsiveScrub = isMobile ? 5 : isTablet ? 3 : scrub;

      gsap.to(sectionsRef.current, {
        x: -scrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: responsiveScrub,
          start: "top top",
          end: `+=${responsiveScrollDistance}`,
          invalidateOnRefresh: true,
          pinSpacing: true,
          markers: false,
          onUpdate: (self) => {
            if (onUpdate) {
              onUpdate(self.progress);
            }
          },
          // Ensure scroll starts at top after initialization
          onRefresh: () => {
            if (window.scrollY > 0 && window.scrollY < 100) {
              window.scrollTo({ top: 0, left: 0, behavior: "instant" });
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
