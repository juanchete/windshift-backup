import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect } from "react";

interface SailShapeProps {
  className?: string;
  variant?: "gradient" | "blue" | "green" | "white";
  opacity?: number;
  enable3D?: boolean;
  rotation?: number;
}

export const SailShape = ({
  className = "",
  variant = "gradient",
  opacity = 0.2,
  enable3D = false,
  rotation = 0
}: SailShapeProps) => {
  const gradientId = `sailGradient-${variant}-${Math.random().toString(36).substr(2, 9)}`;
  const gradientId2 = `sailGradient2-${variant}-${Math.random().toString(36).substr(2, 9)}`;
  const ref = useRef<SVGSVGElement>(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springRotateX = useSpring(rotateX, { stiffness: 100, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 100, damping: 20 });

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

  // Render based on variant
  const renderSailPaths = () => {
    if (variant === "white") {
      return (
        <>
          <path className="cls-1" fill="#ffffff" d="M1359.52,1811.07c-35.62-13.42-72.03-25.14-109.21-35.06-17.14-4.6-34.42-8.8-51.85-12.6-77.87-17.01-158.65-26.26-241.46-26.84-1.65-.03-14.62-.03-17.54,0-288.9,2.1-552.83,109.18-755.54,285.02,266.02-246.81,453.4-577.17,520.43-949.35,17.86-99.11,27.19-201.17,27.19-305.41,0-275.7-65.2-536.19-181.02-766.84,351.84,424.88,610.58,929.65,744.99,1483.04,13.63,56.16,25.99,112.8,37,169.94,10.15,52.31,19.16,105.01,27.03,158.09Z"/>
          <path className="cls-2" fill="#ffffff" opacity="0.85" d="M1185.23,1917.99c-181.4,275.96-457.28,484.28-781.64,578.93-112.48,32.82-230.78,51.99-353.01,55.55,15.89-29.05,48.87-98.82,43.07-191.59-7.39-118.27-72.9-195.31-93.65-217.9,21,7.84,42.31,15.04,63.87,21.66,13.42,4.12,26.95,8,40.58,11.64,94.62,25.3,193.97,38.99,296.43,39.44.77.03,15.2.03,18.63-.03,294.14-3.19,562.16-115.22,765.72-297.7Z"/>
        </>
      );
    }

    if (variant === "blue") {
      return (
        <>
          <path className="cls-1" fill="#00458e" d="M1359.52,1811.07c-35.62-13.42-72.03-25.14-109.21-35.06-17.14-4.6-34.42-8.8-51.85-12.6-77.87-17.01-158.65-26.26-241.46-26.84-1.65-.03-14.62-.03-17.54,0-288.9,2.1-552.83,109.18-755.54,285.02,266.02-246.81,453.4-577.17,520.43-949.35,17.86-99.11,27.19-201.17,27.19-305.41,0-275.7-65.2-536.19-181.02-766.84,351.84,424.88,610.58,929.65,744.99,1483.04,13.63,56.16,25.99,112.8,37,169.94,10.15,52.31,19.16,105.01,27.03,158.09Z"/>
          <path className="cls-2" fill="#ccdae8" d="M1185.23,1917.99c-181.4,275.96-457.28,484.28-781.64,578.93-112.48,32.82-230.78,51.99-353.01,55.55,15.89-29.05,48.87-98.82,43.07-191.59-7.39-118.27-72.9-195.31-93.65-217.9,21,7.84,42.31,15.04,63.87,21.66,13.42,4.12,26.95,8,40.58,11.64,94.62,25.3,193.97,38.99,296.43,39.44.77.03,15.2.03,18.63-.03,294.14-3.19,562.16-115.22,765.72-297.7Z"/>
        </>
      );
    }

    if (variant === "green") {
      return (
        <>
          <path className="cls-1" fill="#ace894" d="M1359.52,1811.07c-35.62-13.42-72.03-25.14-109.21-35.06-17.14-4.6-34.42-8.8-51.85-12.6-77.87-17.01-158.65-26.26-241.46-26.84-1.65-.03-14.62-.03-17.54,0-288.9,2.1-552.83,109.18-755.54,285.02,266.02-246.81,453.4-577.17,520.43-949.35,17.86-99.11,27.19-201.17,27.19-305.41,0-275.7-65.2-536.19-181.02-766.84,351.84,424.88,610.58,929.65,744.99,1483.04,13.63,56.16,25.99,112.8,37,169.94,10.15,52.31,19.16,105.01,27.03,158.09Z"/>
          <path className="cls-2" fill="#ffffff" opacity="0.7" d="M1185.23,1917.99c-181.4,275.96-457.28,484.28-781.64,578.93-112.48,32.82-230.78,51.99-353.01,55.55,15.89-29.05,48.87-98.82,43.07-191.59-7.39-118.27-72.9-195.31-93.65-217.9,21,7.84,42.31,15.04,63.87,21.66,13.42,4.12,26.95,8,40.58,11.64,94.62,25.3,193.97,38.99,296.43,39.44.77.03,15.2.03,18.63-.03,294.14-3.19,562.16-115.22,765.72-297.7Z"/>
        </>
      );
    }

    // Default: gradient variant matching brand icon
    return (
      <>
        <defs>
          <linearGradient id={gradientId} x1="1497.58" y1="-133.84" x2="413.29" y2="1943.27" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#000328"/>
            <stop offset=".18" stopColor="#00062c"/>
            <stop offset=".39" stopColor="#000f3b"/>
            <stop offset=".61" stopColor="#001e52"/>
            <stop offset=".84" stopColor="#003373"/>
            <stop offset="1" stopColor="#00458e"/>
          </linearGradient>
          <linearGradient id={gradientId2} x1="1674.27" y1="-41.61" x2="589.99" y2="2035.51" xlinkHref={`#${gradientId}`}/>
        </defs>
        <path fill={`url(#${gradientId})`} d="M1359.52,1811.07c-35.62-13.42-72.03-25.14-109.21-35.06-17.14-4.6-34.42-8.8-51.85-12.6-77.87-17.01-158.65-26.26-241.46-26.84-1.65-.03-14.62-.03-17.54,0-288.9,2.1-552.83,109.18-755.54,285.02,266.02-246.81,453.4-577.17,520.43-949.35,17.86-99.11,27.19-201.17,27.19-305.41,0-275.7-65.2-536.19-181.02-766.84,351.84,424.88,610.58,929.65,744.99,1483.04,13.63,56.16,25.99,112.8,37,169.94,10.15,52.31,19.16,105.01,27.03,158.09Z"/>
        <path fill={`url(#${gradientId2})`} d="M1185.23,1917.99c-181.4,275.96-457.28,484.28-781.64,578.93-112.48,32.82-230.78,51.99-353.01,55.55,15.89-29.05,48.87-98.82,43.07-191.59-7.39-118.27-72.9-195.31-93.65-217.9,21,7.84,42.31,15.04,63.87,21.66,13.42,4.12,26.95,8,40.58,11.64,94.62,25.3,193.97,38.99,296.43,39.44.77.03,15.2.03,18.63-.03,294.14-3.19,562.16-115.22,765.72-297.7Z"/>
      </>
    );
  };

  return (
    <motion.svg
      ref={ref}
      viewBox="0 0 1359.52 2552.47"
      className={`sail-shape ${className}`}
      initial={{ opacity: 0, scale: 0.9, rotate: rotation }}
      animate={{ opacity, scale: 1, rotate: rotation }}
      transition={{ duration: 0.8 }}
      style={enable3D ? {
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformStyle: "preserve-3d",
      } : undefined}
    >
      {renderSailPaths()}
    </motion.svg>
  );
};
