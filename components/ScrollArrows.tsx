import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface IScrollArrowsProps {
  currentIndex: number;
  totalCount: number;
  variant?: "light" | "dark";
  onNavigate: (direction: "prev" | "next") => void;
}

export const ScrollArrows = ({ currentIndex, totalCount, variant = "light", onNavigate }: IScrollArrowsProps) => {
  const [isMounted, setIsMounted] = useState(false);
  const isLight = variant === "light";
  const arrowClass = isLight ? "text-primary" : "text-white";
  const bgClass = isLight ? "bg-white" : "bg-white/10 backdrop-blur-sm";

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <>
      {/* Left Arrow - Hidden on mobile */}
      {currentIndex > 0 && (
        <motion.div
          onClick={() => onNavigate("prev")}
          className={`hidden md:flex absolute left-2 sm:left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-14 h-14 md:w-12 md:h-12 ${bgClass} rounded-full items-center justify-center shadow-elegant cursor-pointer hover:scale-110 transition-smooth touch-manipulation active:scale-95`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronLeft className={`w-7 h-7 md:w-6 md:h-6 ${arrowClass}`} />
        </motion.div>
      )}

      {/* Right Arrow - Hidden on mobile */}
      {currentIndex < totalCount - 1 && (
        <motion.div
          onClick={() => onNavigate("next")}
          className={`hidden md:flex absolute right-2 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-14 h-14 md:w-12 md:h-12 ${bgClass} rounded-full items-center justify-center shadow-elegant cursor-pointer hover:scale-110 transition-smooth animate-pulse touch-manipulation active:scale-95`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronRight className={`w-7 h-7 md:w-6 md:h-6 ${arrowClass}`} />
        </motion.div>
      )}
    </>
  );
};
