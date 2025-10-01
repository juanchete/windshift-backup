import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { MagneticButton } from "./MagneticButton";
import { SailShape } from "./SailShape";
import { ParticleSystem } from "./ParticleSystem";

const testimonials = [
  {
    quote: "We cut document processing time from 3 days to 4 hours. The Knowledge Base alone is worth it.",
    author: "Sarah Mitchell",
    title: "Managing Director",
    company: "Benchmark Capital"
  },
  {
    quote: "Finally, a platform that understands how diligence actually works. Built by people who've been in the trenches.",
    author: "James Chen",
    title: "Partner",
    company: "Sequoia Ventures"
  },
  {
    quote: "Reduced vendor coordination from 40% of our time to less than 10%. We can focus on actual analysis now.",
    author: "Alexandra Davis",
    title: "VP of Operations",
    company: "Insight Advisory"
  }
];

export const ProofAndCTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <section ref={ref} className="relative min-h-screen flex items-center bg-primary overflow-hidden">
      {/* Particle System Background */}
      <ParticleSystem count={35} />

      {/* Large prominent sails like the icon - vertical orientation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large white sail - left side, natural vertical orientation */}
        <motion.div
          className="absolute top-[15%] left-[10%] w-[700px] h-[700px]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 0.5, scale: 1 } : {}}
          transition={{ duration: 1.5 }}
        >
          <SailShape variant="gradient" opacity={1} rotation={-10} />
        </motion.div>

        {/* Large gradient sail - right side, slight angle */}
        <motion.div
          className="absolute bottom-[10%] right-[8%] w-[800px] h-[800px]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 0.45, scale: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.3 }}
        >
          <SailShape variant="gradient" opacity={1} rotation={15} />
        </motion.div>
      </div>
      
      <div className="container mx-auto px-6 py-32 relative z-10">
        <div className="max-w-5xl mx-auto space-y-20">
          {/* Social proof */}
          <motion.div
            className="text-center space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl text-white font-heading uppercase tracking-wide">
              Trusted by decisive teams
            </h3>
            
            {/* Logo grid placeholder */}
            <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center opacity-50">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-12 bg-white/10 rounded-lg flex items-center justify-center"
                >
                  <div className="w-3/4 h-1/2 bg-white/20 rounded" />
                </div>
              ))}
            </div>
          </motion.div>
          
          {/* Testimonial carousel */}
          <motion.div
            className="relative min-h-[300px] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: currentTestimonial === index ? 1 : 0,
                  scale: currentTestimonial === index ? 1 : 0.95
                }}
                transition={{ duration: 0.4 }}
              >
                <blockquote className="space-y-6">
                  <p className="text-2xl md:text-4xl text-white leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <footer className="text-lg text-neutral">
                    <span className="block font-heading">— {testimonial.author}</span>
                    <span className="block">{testimonial.title}, {testimonial.company}</span>
                  </footer>
                </blockquote>
              </motion.div>
            ))}
            
            {/* Dot indicators */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-smooth ${
                    index === currentTestimonial ? "bg-neutral w-8" : "bg-white/30"
                  }`}
                />
              ))}
            </div>
          </motion.div>
          
          {/* Final CTA */}
          <motion.div
            className="text-center space-y-8 pt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl text-white leading-tight">
              Ready to transform your diligence workflow?
            </h2>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <MagneticButton
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth text-lg px-10 py-7 font-semibold"
                magneticStrength={0.5}
              >
                Start Demo
              </MagneticButton>
              <MagneticButton
                size="lg"
                className="bg-secondary text-white hover:bg-secondary/90 transition-smooth text-lg px-10 py-7 font-semibold"
                magneticStrength={0.5}
              >
                Request Demo
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
