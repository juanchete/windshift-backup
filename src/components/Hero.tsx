import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ParticleSystem } from "./ParticleSystem";
import platformDark from "@/assets/platform-dark.png";
import platformLight from "@/assets/platform-light.png";
import heroSailBackground from "@/assets/hero-sail-background.png";
import { useState, useEffect } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
export const Hero = () => {
  const projectCommandCenter = [
    "WindShift Exchange",
    "WindShift Workspace",
    "Project Knowledge Base",
    "Document Intelligence"
  ];

  const teamCollaboration = [
    "Data & Expertise",
    "Human-AI Collaboration",
    "Institutional Memory",
    "Foundation Layer"
  ];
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

      {/* Background image with bright blue sail shapes */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: `url(${heroSailBackground})` }}
      />
      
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
          
          
          {/* Headline */}
          <h1 className="text-4xl md:text-6xl text-primary-foreground leading-tight">
            Full-scope diligence platform
            <br />
            for <span className="text-accent">decisive teams.</span>
          </h1>
          
          {/* Subhead */}
          <p className="text-lg md:text-xl text-primary-foreground text-justify">
            Cut diligence costs by 50% while accelerating insights. Launching with operational document intelligence, conversational data analytics, and AI agents - with continuous platform expansion ahead.
          </p>
          
          {/* Capability chips */}
          <div className="pt-4">
            <div className="flex flex-col gap-6 md:gap-3">
              {/* Headers Row */}
              <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-6 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="w-full"
                >
                  <Badge
                    variant="secondary"
                    className="px-5 py-3 text-sm bg-secondary/20 text-primary-foreground border-2 border-secondary hover:bg-secondary/30 transition-smooth backdrop-blur-sm text-center w-full justify-center font-semibold"
                  >
                    Project Command Center
                  </Badge>
                </motion.div>

                <motion.div
                  className="flex md:hidden items-center justify-center -my-3"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <ArrowDown className="w-6 h-6 text-secondary" />
                </motion.div>
                <motion.div
                  className="hidden md:flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <ArrowRight className="w-6 h-6 text-secondary" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="w-full"
                >
                  <Badge
                    variant="secondary"
                    className="px-5 py-3 text-sm bg-secondary/20 text-primary-foreground border-2 border-secondary hover:bg-secondary/30 transition-smooth backdrop-blur-sm text-center w-full justify-center font-semibold"
                  >
                    Team Collaboration
                  </Badge>
                </motion.div>
              </div>

              {/* Pills with arrows */}
              {projectCommandCenter.map((leftCapability, index) => (
                <div key={leftCapability} className="grid md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-6 items-center">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="w-full"
                  >
                    <Badge
                      variant="secondary"
                      className="px-5 py-3 text-sm bg-secondary/20 text-primary-foreground border-secondary/30 hover:bg-secondary/30 transition-smooth backdrop-blur-sm text-center w-full justify-center"
                    >
                      {leftCapability}
                    </Badge>
                  </motion.div>

                  <motion.div
                    className="flex md:hidden items-center justify-center -my-3"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    <ArrowDown className="w-6 h-6 text-secondary" />
                  </motion.div>
                  <motion.div
                    className="hidden md:flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    <ArrowRight className="w-6 h-6 text-secondary" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="w-full"
                  >
                    <Badge
                      variant="secondary"
                      className="px-5 py-3 text-sm bg-secondary/20 text-primary-foreground border-secondary/30 hover:bg-secondary/30 transition-smooth backdrop-blur-sm text-center w-full justify-center"
                    >
                      {teamCollaboration[index]}
                    </Badge>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
          
          {/* CTAs */}
          <motion.div
            className="pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-6 items-center">
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-smooth text-base px-8 py-6 w-full"
              >
                Request a demo
              </Button>

              <div className="hidden md:block w-6" />

              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth text-base px-8 py-6 w-full"
              >
                Try It
              </Button>
            </div>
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
          {/* Multi-layer border treatment for screenshot appearance */}
          <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-secondary/40 bg-secondary/10 p-1">
            {/* Inner border layer */}
            <div className="relative rounded-lg overflow-hidden border-2 border-secondary/60 shadow-inner bg-background/5">
              {/* Browser-like chrome bar */}
              <div className="bg-secondary/20 border-b border-secondary/40 px-4 py-2 flex items-center gap-2 backdrop-blur-sm">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
                </div>
                <div className="flex-1 text-center text-xs text-primary-foreground/50 font-medium">
                  WindShift Platform
                </div>
              </div>

              {/* Screenshot content */}
              <div className="relative bg-background/10">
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
            </div>
          </div>
        </motion.div>
      </div>
    </section>;
};