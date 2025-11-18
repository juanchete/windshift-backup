import { motion } from "framer-motion";
import { SailShape } from "./SailShape";

interface SailBackgroundProps {
  variant?: "navy" | "light" | "gradient";
  complexity?: "simple" | "medium" | "complex";
}

export const SailBackground = ({
  variant = "navy",
  complexity = "medium"
}: SailBackgroundProps) => {
  const getBackgroundClass = () => {
    switch (variant) {
      case "navy":
        return "bg-primary";
      case "light":
        return "bg-white";
      case "gradient":
        return "gradient-navy";
      default:
        return "bg-primary";
    }
  };

  const getSailVariant = () => {
    switch (variant) {
      case "navy":
        return "gradient";
      case "light":
        return "blue";
      case "gradient":
        return "gradient";
      default:
        return "gradient";
    }
  };

  const renderSimpleSails = () => (
    <>
      {/* Large diagonal sail - top right */}
      <motion.div
        className="absolute -top-32 -right-32 w-[800px] h-[800px] opacity-20"
        initial={{ opacity: 0, x: 100, rotate: -15 }}
        animate={{ opacity: 0.2, x: 0, rotate: -15 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      >
        <SailShape variant={getSailVariant()} opacity={0.2} rotation={-15} />
      </motion.div>

      {/* Medium sail - bottom left */}
      <motion.div
        className="absolute -bottom-20 -left-20 w-[500px] h-[500px] opacity-15"
        initial={{ opacity: 0, x: -100, rotate: 25 }}
        animate={{ opacity: 0.15, x: 0, rotate: 25 }}
        transition={{ duration: 1.2, delay: 0.4 }}
      >
        <SailShape variant="white" opacity={0.15} rotation={25} />
      </motion.div>
    </>
  );

  const renderMediumSails = () => (
    <>
      {/* Large diagonal sail - top right */}
      <motion.div
        className="absolute -top-40 right-0 w-[900px] h-[900px] opacity-25"
        initial={{ opacity: 0, x: 100, rotate: -20 }}
        animate={{ opacity: 0.25, x: 0, rotate: -20 }}
        transition={{ duration: 1.2, delay: 0.1 }}
      >
        <SailShape variant={getSailVariant()} opacity={0.25} rotation={-20} />
      </motion.div>

      {/* Medium sail - center right */}
      <motion.div
        className="absolute top-1/3 right-0 w-[600px] h-[600px] opacity-18"
        initial={{ opacity: 0, x: 80, rotate: 10 }}
        animate={{ opacity: 0.18, x: 0, rotate: 10 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        <SailShape variant="blue" opacity={0.18} rotation={10} />
      </motion.div>

      {/* Large sail - bottom left */}
      <motion.div
        className="absolute -bottom-32 -left-32 w-[700px] h-[700px] opacity-20"
        initial={{ opacity: 0, x: -100, rotate: 30 }}
        animate={{ opacity: 0.2, x: 0, rotate: 30 }}
        transition={{ duration: 1.2, delay: 0.5 }}
      >
        <SailShape variant="white" opacity={0.2} rotation={30} />
      </motion.div>

      {/* Small accent sail - mid left */}
      <motion.div
        className="absolute top-1/2 -left-20 w-[350px] h-[350px] opacity-12"
        initial={{ opacity: 0, rotate: -35 }}
        animate={{ opacity: 0.12, rotate: -35 }}
        transition={{ duration: 1.2, delay: 0.7 }}
      >
        <SailShape variant="white" opacity={0.12} rotation={-35} />
      </motion.div>
    </>
  );

  const renderComplexSails = () => (
    <>
      {/* Extra large diagonal sail - top right background */}
      <motion.div
        className="absolute -top-60 -right-40 w-[1100px] h-[1100px] opacity-30"
        initial={{ opacity: 0, x: 150, rotate: -25 }}
        animate={{ opacity: 0.3, x: 0, rotate: -25 }}
        transition={{ duration: 1.4, delay: 0 }}
      >
        <SailShape variant={getSailVariant()} opacity={0.3} rotation={-25} />
      </motion.div>

      {/* Large sail - top right foreground */}
      <motion.div
        className="absolute -top-20 right-0 w-[750px] h-[750px] opacity-22"
        initial={{ opacity: 0, x: 100, rotate: -15 }}
        animate={{ opacity: 0.22, x: 0, rotate: -15 }}
        transition={{ duration: 1.4, delay: 0.2 }}
      >
        <SailShape variant="blue" opacity={0.22} rotation={-15} />
      </motion.div>

      {/* Medium diagonal sail - center right */}
      <motion.div
        className="absolute top-1/4 right-0 w-[550px] h-[550px] opacity-16"
        initial={{ opacity: 0, x: 80, rotate: 5 }}
        animate={{ opacity: 0.16, x: 0, rotate: 5 }}
        transition={{ duration: 1.4, delay: 0.4 }}
      >
        <SailShape variant={getSailVariant()} opacity={0.16} rotation={5} />
      </motion.div>

      {/* Large sail - bottom left background */}
      <motion.div
        className="absolute -bottom-40 -left-40 w-[850px] h-[850px] opacity-25"
        initial={{ opacity: 0, x: -120, rotate: 35 }}
        animate={{ opacity: 0.25, x: 0, rotate: 35 }}
        transition={{ duration: 1.4, delay: 0.6 }}
      >
        <SailShape variant="white" opacity={0.25} rotation={35} />
      </motion.div>

      {/* Medium sail - bottom left foreground */}
      <motion.div
        className="absolute bottom-0 -left-20 w-[600px] h-[600px] opacity-18"
        initial={{ opacity: 0, x: -100, rotate: 25 }}
        animate={{ opacity: 0.18, x: 0, rotate: 25 }}
        transition={{ duration: 1.4, delay: 0.8 }}
      >
        <SailShape variant="white" opacity={0.18} rotation={25} />
      </motion.div>

      {/* Small accent sail - mid left */}
      <motion.div
        className="absolute top-1/2 left-10 w-[350px] h-[350px] opacity-12"
        initial={{ opacity: 0, rotate: -30 }}
        animate={{ opacity: 0.12, rotate: -30 }}
        transition={{ duration: 1.4, delay: 1 }}
      >
        <SailShape variant="blue" opacity={0.12} rotation={-30} />
      </motion.div>

      {/* Tiny accent - top center */}
      <motion.div
        className="absolute top-20 left-1/3 w-[250px] h-[250px] opacity-10"
        initial={{ opacity: 0, rotate: 45 }}
        animate={{ opacity: 0.1, rotate: 45 }}
        transition={{ duration: 1.4, delay: 1.2 }}
      >
        <SailShape variant="white" opacity={0.1} rotation={45} />
      </motion.div>
    </>
  );

  const renderSails = () => {
    switch (complexity) {
      case "simple":
        return renderSimpleSails();
      case "medium":
        return renderMediumSails();
      case "complex":
        return renderComplexSails();
      default:
        return renderMediumSails();
    }
  };

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${getBackgroundClass()}`}>
      {renderSails()}
    </div>
  );
};
