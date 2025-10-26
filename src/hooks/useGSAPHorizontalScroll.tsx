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

      const isMobile = viewportWidth < 768;
      const isTablet = viewportWidth >= 768 && viewportWidth < 1024;

      // Calcular la distancia de scroll basada en el ancho total y número de secciones
      const calculatedDistance = scrollAmount * (isMobile ? 2.5 : isTablet ? 1.8 : 1.5);
      const responsiveScrollDistance = Math.max(calculatedDistance, isMobile ? 3000 : isTablet ? 3500 : scrollDistance);
      const responsiveScrub = isMobile ? 1.5 : scrub;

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
