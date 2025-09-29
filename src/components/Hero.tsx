import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SailShape } from "./SailShape";
import logoHorizontal from "@/assets/logo-horizontal.svg";

export const Hero = () => {
  const capabilities = ["Data & Docs", "Analysis & Insights", "Expert & Data Network", "Governance & Reporting"];
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-navy">
      {/* Background diagonal grid */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 40" stroke="white" strokeWidth="0.5" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      {/* Large sail shape on right */}
      <div className="absolute -right-32 top-0 w-[600px] h-[900px] opacity-10">
        <SailShape className="w-full h-full" opacity={1} />
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-6 z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Logo */}
          <motion.img
            src={logoHorizontal}
            alt="WindShift"
            className="h-16 mx-auto mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          />
          
          {/* Headline */}
          <h1 className="text-5xl md:text-7xl text-white leading-tight">
            Full-scope diligence platform for decisive teams.
          </h1>
          
          {/* Subhead */}
          <p className="text-xl md:text-2xl text-neutral max-w-3xl mx-auto">
            From intake to IC — one workspace for sourcing, analysis, and board-ready outputs.
          </p>
          
          {/* Capability chips */}
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            {capabilities.map((capability, index) => (
              <motion.div
                key={capability}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Badge
                  variant="secondary"
                  className="px-6 py-3 text-sm bg-white/10 text-white border-white/20 hover:bg-white/20 transition-smooth"
                >
                  {capability}
                </Badge>
              </motion.div>
            ))}
          </div>
          
          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth text-lg px-8 py-6"
            >
              Request Demo
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-primary transition-smooth text-lg px-8 py-6"
            >
              Start Demo
            </Button>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Animated diagonal sweep */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"
        initial={{ x: "-100%", y: "-100%" }}
        animate={{ x: "100%", y: "100%" }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
    </section>
  );
};
