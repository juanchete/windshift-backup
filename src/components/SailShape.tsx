import { motion } from "framer-motion";

interface SailShapeProps {
  className?: string;
  variant?: "default" | "blue" | "green";
  opacity?: number;
}

export const SailShape = ({ className = "", variant = "default", opacity = 0.1 }: SailShapeProps) => {
  const gradientId = `sailGradient-${variant}-${Math.random().toString(36).substr(2, 9)}`;
  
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
  
  return (
    <motion.svg
      viewBox="0 0 200 300"
      className={`sail-shape ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity, scale: 1 }}
      transition={{ duration: 0.8 }}
    >
      <path
        d="M 0 0 L 200 0 L 100 300 Z"
        fill={`url(#${gradientId})`}
      />
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colors.start} />
          <stop offset="100%" stopColor={colors.end} />
        </linearGradient>
      </defs>
    </motion.svg>
  );
};
