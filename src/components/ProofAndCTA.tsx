import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ParticleSystem } from "./ParticleSystem";
import proofCtaBackground from "@/assets/proof-cta-background.png";

const testimonial = {
  quote: "Finally, a platform that understands how diligence actually works. Built by people who've been in the trenches.",
  author: "James Chen",
  title: "Partner",
  company: "Sequoia Ventures"
};

export const ProofAndCTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  return (
    <section ref={ref} className="relative min-h-[60vh] flex items-center bg-primary overflow-hidden">
      {/* Particle System Background */}
      <ParticleSystem count={35} />

      {/* Background image with bright blue sail shapes */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: `url(${proofCtaBackground})` }}
      />
      
      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Testimonial */}
          <motion.div
            className="flex flex-col items-center justify-center text-center px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <blockquote className="space-y-4">
              <p className="text-xl md:text-2xl text-white leading-relaxed">
                "{testimonial.quote}"
              </p>
              <footer className="text-base text-white">
                <span className="block font-heading">— {testimonial.author}</span>
                <span className="block">{testimonial.title}, {testimonial.company}</span>
              </footer>
            </blockquote>
          </motion.div>
          
          {/* Final CTA */}
          <motion.div
            className="text-center space-y-6 pt-8"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h2 className="text-2xl md:text-4xl text-white leading-tight">
              Ready to transform your diligence workflow?
            </h2>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">

              <Button
                size="lg"
                className="bg-secondary text-white hover:bg-secondary/90 transition-smooth text-base px-8 py-6 font-semibold w-48"
              >
                Request Demo
              </Button>
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth text-base px-8 py-6 font-semibold w-48"
              >
                Try It
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
