import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { SailShape } from "./SailShape";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

export const DayOneValue = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  const [dealSize, setDealSize] = useState([50]);
  const [timeline, setTimeline] = useState([8]);
  const [vendorCount, setVendorCount] = useState([5]);
  
  const timeSavings = Math.round((timeline[0] * vendorCount[0] * 0.4));
  const costSavings = Math.round((dealSize[0] * vendorCount[0] * 0.15));
  
  return (
    <section ref={ref} className="relative min-h-screen flex items-center gradient-navy overflow-hidden">
      {/* Brand-aligned sails with authentic geometry */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large gradient sail - top right */}
        <div className="absolute -right-32 -top-32 w-[650px] h-[650px] opacity-20">
          <SailShape variant="gradient" className="w-full h-full" opacity={0.2} rotation={-18} />
        </div>

        {/* White accent sail - bottom left */}
        <div className="absolute -left-20 bottom-10 w-[450px] h-[450px] opacity-15">
          <SailShape variant="white" opacity={0.15} rotation={25} />
        </div>

        {/* Small blue sail - center right */}
        <div className="absolute right-10 top-1/3 w-[300px] h-[300px] opacity-12">
          <SailShape variant="blue" opacity={0.12} rotation={10} />
        </div>

        {/* Additional blue sail - top left */}
        <div className="absolute -left-32 top-20 w-[400px] h-[400px] opacity-10">
          <SailShape variant="blue" opacity={0.1} rotation={-30} />
        </div>

        {/* Medium gradient sail - bottom right */}
        <div className="absolute -right-20 -bottom-20 w-[500px] h-[500px] opacity-18">
          <SailShape variant="gradient" opacity={0.18} rotation={35} />
        </div>
      </div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            className="space-y-6 text-white"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl leading-tight">
              Start with a scoped pilot.
            </h2>
            
            <p className="text-xl text-neutral">
              Bring a live deal or a proof dataset. We configure a lane and ship outputs fast.
            </p>
          </motion.div>
          
          {/* Right widget - ROI Calculator */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="bg-white p-8 space-y-6 shadow-elegant">
              <h3 className="text-2xl font-heading text-primary">ROI Calculator</h3>
              
              <div className="space-y-6">
                {/* Deal Size */}
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-body text-muted-foreground">Deal Size (M)</label>
                    <span className="text-sm font-bold text-primary">${dealSize[0]}M</span>
                  </div>
                  <Slider
                    value={dealSize}
                    onValueChange={setDealSize}
                    min={10}
                    max={500}
                    step={10}
                    className="w-full"
                  />
                </div>
                
                {/* Timeline */}
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-body text-muted-foreground">Timeline (weeks)</label>
                    <span className="text-sm font-bold text-primary">{timeline[0]} weeks</span>
                  </div>
                  <Slider
                    value={timeline}
                    onValueChange={setTimeline}
                    min={1}
                    max={24}
                    step={1}
                    className="w-full"
                  />
                </div>
                
                {/* Vendor Count */}
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-body text-muted-foreground">Vendor Count</label>
                    <span className="text-sm font-bold text-primary">{vendorCount[0]} vendors</span>
                  </div>
                  <Slider
                    value={vendorCount}
                    onValueChange={setVendorCount}
                    min={1}
                    max={15}
                    step={1}
                    className="w-full"
                  />
                </div>
              </div>
              
              {/* Results */}
              <div className="pt-6 border-t border-border space-y-4">
                <motion.div
                  className="bg-accent/10 rounded-lg p-4"
                  key={timeSavings}
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-sm text-muted-foreground mb-1">Time Saved</p>
                  <p className="text-3xl font-heading text-accent">{timeSavings} hours</p>
                </motion.div>
                
                <motion.div
                  className="bg-accent/10 rounded-lg p-4"
                  key={costSavings}
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-sm text-muted-foreground mb-1">Cost Reduction</p>
                  <p className="text-3xl font-heading text-accent">${costSavings}K</p>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
