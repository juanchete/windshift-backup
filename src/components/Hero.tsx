import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { SailShape } from "./SailShape";
import { ParticleSystem } from "./ParticleSystem";
import { MagneticButton } from "./MagneticButton";
import { TypewriterText } from "./TypewriterText";
import platformDark from "@/assets/platform-dark.png";
import platformLight from "@/assets/platform-light.png";
import { useState, useEffect } from "react";
export const Hero = () => {
  const capabilities = ["Data & Docs", "Analysis & Insights", "Expert & Data Network", "Governance & Reporting"];
  const [currentImage, setCurrentImage] = useState(0);
  const platformImages = [platformDark, platformLight];
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage(prev => (prev + 1) % platformImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  return <section className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      {/* Particle System Background */}
      <ParticleSystem count={40} />
      
      {/* Decorative sail shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Bottom left sail */}
        <motion.div 
          className="absolute -bottom-20 -left-20 w-64 h-64 opacity-30"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.3, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <SailShape variant="green" opacity={0.3} />
        </motion.div>
        
        {/* Top right sail */}
        <motion.div 
          className="absolute -top-32 -right-32 w-96 h-96 opacity-20"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <SailShape variant="blue" opacity={0.2} />
        </motion.div>
        
        {/* Small accent sail */}
        <motion.div 
          className="absolute top-1/4 right-1/4 w-32 h-32 opacity-25"
          initial={{ opacity: 0, rotate: -45 }}
          animate={{ opacity: 0.25, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
        >
          <SailShape variant="default" opacity={0.25} />
        </motion.div>
      </div>
      
      {/* Content - Split Layout */}
      <div className="container mx-auto px-6 z-10 grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
        <motion.div className="space-y-8" initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8
      }}>
          {/* Logo */}
          
          
          {/* Headline with Typewriter Effect */}
          <h1 className="text-4xl md:text-6xl text-primary-foreground leading-tight">
            <span className="uppercase block">
              <TypewriterText text="Full-scope diligence platform" delay={0.05} speed={0.005} />
            </span>
            <span className="uppercase block">
              for <span className="text-accent">
                <TypewriterText text="decisive teams." delay={0.25} speed={0.005} />
              </span>
            </span>
          </h1>
          
          {/* Subhead */}
          <p className="text-lg md:text-xl text-neutral">
            From intake to IC — one workspace for sourcing, analysis, and board-ready outputs.
          </p>
          
          {/* Capability chips */}
          <div className="flex flex-wrap gap-3 pt-4">
            {capabilities.map((capability, index) => <motion.div key={capability} initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.5 + index * 0.1
          }}>
                <Badge variant="secondary" className="px-5 py-2.5 text-sm bg-secondary/20 text-primary-foreground border-secondary/30 hover:bg-secondary/30 transition-smooth backdrop-blur-sm">
                  {capability}
                </Badge>
              </motion.div>)}
          </div>
          
          {/* CTAs with Magnetic Effect */}
          <motion.div className="flex flex-wrap gap-4 pt-6" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.9
        }}>
            <MagneticButton 
              size="lg" 
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-smooth text-base px-8 py-6"
              magneticStrength={0.4}
            >
              Request a demo
            </MagneticButton>
            <MagneticButton 
              size="lg" 
              className="bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth text-base px-8 py-6"
              magneticStrength={0.4}
            >
              Start demo
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right side - Platform UI Screenshots */}
        <motion.div className="hidden lg:block relative" initial={{
        opacity: 0,
        scale: 0.9
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 1,
        delay: 0.5
      }}>
          <div className="relative rounded-lg overflow-hidden shadow-2xl border border-secondary/30">
            {platformImages.map((img, idx) => <motion.img key={idx} src={img} alt={`WindShift Platform ${idx === 0 ? 'Dark' : 'Light'} Mode`} className="w-full h-auto" initial={{
            opacity: 0
          }} animate={{
            opacity: currentImage === idx ? 1 : 0,
            scale: currentImage === idx ? 1 : 1.05
          }} transition={{
            duration: 0.8
          }} style={{
            position: idx === 0 ? 'relative' : 'absolute',
            top: 0,
            left: 0,
            width: '100%'
          }} />)}
            
            {/* Mode indicator dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-black/50 px-3 py-2 rounded-full backdrop-blur-sm">
              {platformImages.map((_, idx) => <button key={idx} onClick={() => setCurrentImage(idx)} className={`w-2 h-2 rounded-full transition-all ${currentImage === idx ? 'bg-white w-6' : 'bg-white/40'}`} aria-label={`Show ${idx === 0 ? 'dark' : 'light'} mode`} />)}
            </div>
          </div>
        </motion.div>
      </div>
    </section>;
};