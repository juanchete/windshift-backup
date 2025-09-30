import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect } from "react";

interface SailShapeProps {
  className?: string;
  variant?: "default" | "blue" | "green";
  opacity?: number;
  enable3D?: boolean;
}

export const SailShape = ({ 
  className = "", 
  variant = "default", 
  opacity = 0.1,
  enable3D = true 
}: SailShapeProps) => {
  const gradientId = `sailGradient-${variant}-${Math.random().toString(36).substr(2, 9)}`;
  const ref = useRef<SVGSVGElement>(null);
  
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  
  const springRotateX = useSpring(rotateX, { stiffness: 100, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 100, damping: 20 });
  
  const getGradientColors = () => {
    switch (variant) {
      case "blue":
        return {
          start: "#00458e",
          end: "#ccdae8"
        };
      case "green":
        return {
          start: "#ace894",
          end: "#ffffff"
        };
      default:
        return {
          start: "#ffffff",
          end: "#ccdae8"
        };
    }
  };
  
  const colors = getGradientColors();
  
  useEffect(() => {
    if (!enable3D) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;
      
      const maxDistance = 300;
      const distance = Math.sqrt(mouseX * mouseX + mouseY * mouseY);
      
      if (distance < maxDistance) {
        const strength = (maxDistance - distance) / maxDistance;
        rotateY.set((mouseX / rect.width) * 15 * strength);
        rotateX.set(-(mouseY / rect.height) * 15 * strength);
      }
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [enable3D, rotateX, rotateY]);
  
  return (
    <motion.svg
      ref={ref}
      viewBox="0 0 200 300"
      className={`sail-shape ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity, scale: 1 }}
      transition={{ duration: 0.8 }}
      style={enable3D ? {
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformStyle: "preserve-3d",
      } : undefined}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colors.start} />
          <stop offset="100%" stopColor={colors.end} />
        </linearGradient>
        <filter id={`shadow-${gradientId}`}>
          <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
          <feOffset dx="2" dy="2" result="offsetblur"/>
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.3"/>
          </feComponentTransfer>
          <feMerge> 
            <feMergeNode/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <path
        d="M 0 0 L 200 0 L 100 300 Z"
        fill={`url(#${gradientId})`}
        filter={enable3D ? `url(#shadow-${gradientId})` : undefined}
      />
    </motion.svg>
  );
};
