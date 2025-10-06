import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface IScrollArrowsProps {
  currentIndex: number;
  totalCount: number;
  variant?: "light" | "dark";
  onNavigate: (direction: "prev" | "next") => void;
}

export const ScrollArrows = ({ currentIndex, totalCount, variant = "light", onNavigate }: IScrollArrowsProps) => {
  const isLight = variant === "light";
  const arrowClass = isLight ? "text-primary" : "text-white";
  const bgClass = isLight ? "bg-white" : "bg-white/10 backdrop-blur-sm";

  return (
    <>
      {/* Left Arrow */}
      {currentIndex > 0 && (
        <motion.div
          onClick={() => onNavigate("prev")}
          className={`hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 ${bgClass} rounded-full items-center justify-center shadow-elegant cursor-pointer hover:scale-110 transition-smooth`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronLeft className={`w-6 h-6 ${arrowClass}`} />
        </motion.div>
      )}

      {/* Right Arrow */}
      {currentIndex < totalCount - 1 && (
        <motion.div
          onClick={() => onNavigate("next")}
          className={`hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 ${bgClass} rounded-full items-center justify-center shadow-elegant cursor-pointer hover:scale-110 transition-smooth animate-pulse`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronRight className={`w-6 h-6 ${arrowClass}`} />
        </motion.div>
      )}
    </>
  );
};
