import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface IGSAPProgressBarProps {
  variant?: "light" | "dark";
  position?: "top" | "bottom";
  triggerId: string;
  className?: string;
}

export const GSAPProgressBar = ({
  variant = "light",
  position = "top",
  triggerId,
  className
}: IGSAPProgressBarProps) => {
  const maskRef = useRef<SVGRectElement>(null);

  useEffect(() => {
    if (!maskRef.current) return;

    const trigger = document.getElementById(triggerId);
    if (!trigger) return;

    const ctx = gsap.context(() => {
      gsap.to(maskRef.current, {
        attr: { width: "100%" },
        ease: "none",
        scrollTrigger: {
          trigger: trigger,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, [triggerId]);

  return (
    <svg
      className={cn(
        "fixed left-0 w-full h-1 z-50",
        position === "top" ? "top-0" : "bottom-0",
        className
      )}
      preserveAspectRatio="none"
    >
      <defs>
        <mask id={`progress-mask-${triggerId}`}>
          <rect
            ref={maskRef}
            width="0%"
            height="100%"
            fill="white"
          />
        </mask>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill={variant === "light" ? "#0F172A" : "#FFFFFF"}
        mask={`url(#progress-mask-${triggerId})`}
      />
    </svg>
  );
};
