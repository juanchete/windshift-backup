import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SailShape } from "./SailShape";
import logoHorizontal from "@/assets/logo-horizontal.svg";

export const Hero = () => {
  const capabilities = ["Data & Docs", "Analysis & Insights", "Expert & Data Network", "Governance & Reporting"];
  
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-secondary">
      {/* Dramatic curved sail shape on right */}
      <motion.div 
        className="absolute -right-32 top-0 bottom-0 w-2/5 hidden lg:block"
        initial={{ x: 200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        <svg viewBox="0 0 600 1200" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="heroSailGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(210, 39%, 85%)" stopOpacity="0.4" />
              <stop offset="50%" stopColor="hsl(0, 0%, 100%)" stopOpacity="0.2" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path 
            d="M 0 0 Q 300 600 0 1200 L 600 1200 L 600 0 Z" 
            fill="url(#heroSailGradient)"
          />
        </svg>
      </motion.div>
      
      {/* Content - Split Layout */}
      <div className="container mx-auto px-6 z-10 grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Logo */}
          <motion.img
            src={logoHorizontal}
            alt="WindShift"
            className="h-12 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          />
          
          {/* Headline */}
          <h1 className="text-4xl md:text-6xl text-white leading-tight">
            <span className="uppercase">Full-scope diligence platform</span><br/>
            <span className="uppercase">for <span className="text-neutral">decisive teams.</span></span>
          </h1>
          
          {/* Subhead */}
          <p className="text-lg md:text-xl text-neutral/90">
            From intake to IC — one workspace for sourcing, analysis, and board-ready outputs.
          </p>
          
          {/* Capability chips */}
          <div className="flex flex-wrap gap-3 pt-4">
            {capabilities.map((capability, index) => (
              <motion.div
                key={capability}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Badge
                  variant="secondary"
                  className="px-5 py-2.5 text-sm bg-white/10 text-white border-white/20 hover:bg-white/20 transition-smooth backdrop-blur-sm"
                >
                  {capability}
                </Badge>
              </motion.div>
            ))}
          </div>
          
          {/* CTAs */}
          <motion.div
            className="flex flex-wrap gap-4 pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <Button
              size="lg"
              className="bg-white/10 text-white border-2 border-white/20 hover:bg-white/20 backdrop-blur-sm transition-smooth text-base px-8 py-6"
            >
              Request a demo
            </Button>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth text-base px-8 py-6"
            >
              Start demo
            </Button>
          </motion.div>
        </motion.div>

        {/* Right side - Platform UI Preview */}
        <motion.div
          className="hidden lg:block relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="bg-muted/10 backdrop-blur-sm border border-white/20 rounded-lg p-12 shadow-2xl">
            <div className="text-center space-y-4">
              <div className="text-6xl font-heading text-white/60 uppercase tracking-wider">Platform UI</div>
              <div className="text-xl text-white/40 uppercase tracking-wide">Example</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
