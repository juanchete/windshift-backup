import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calculator,
  ShoppingCart,
  Users,
  Database,
  FileText,
  Rocket
} from "lucide-react";
import whatYouGetBackground from "@/assets/what-you-get-background.png";

interface ICapability {
  icon: any;
  title: string;
  description: string;
  badge: string;
  badgeVariant: "success" | "beta" | "horizon";
}

const capabilities: ICapability[] = [
  {
    icon: ShoppingCart,
    title: "WindShift Exchange",
    description: "Access external vendors and WindShift data sources. Seamlessly integrate third-party data and services into your workflow.",
    badge: "Available now",
    badgeVariant: "success"
  },
  {
    icon: Users,
    title: "WindShift Workspace",
    description: "Orchestrate workflows with agent teams and domain-specific tools. Collaborative intelligence at scale.",
    badge: "Available now",
    badgeVariant: "success"
  },
  {
    icon: Database,
    title: "Project Knowledge Base",
    description: "Centralized repository for documents and insights. Your institutional memory, always accessible.",
    badge: "Available now",
    badgeVariant: "success"
  },
  {
    icon: FileText,
    title: "Document Intelligence",
    description: "AI-powered document processing, collections management, and agentic retrieval. Extract insights automatically.",
    badge: "Available now",
    badgeVariant: "success"
  }
];

export const TabbedContent = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  // ROI Calculator state
  const [dealSize, setDealSize] = useState([50]);
  const [timeline, setTimeline] = useState([8]);
  const [vendorCount, setVendorCount] = useState([5]);

  const timeSavings = Math.round((timeline[0] * vendorCount[0] * 0.4));
  const costSavings = Math.round((dealSize[0] * vendorCount[0] * 0.15));

  return (
    <section
      ref={ref}
      className="relative min-h-[80vh] flex items-center bg-white overflow-hidden py-16"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${whatYouGetBackground})` }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <Tabs defaultValue="capabilities" className="w-full">
            {/* Tab Navigation */}
            <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-3 mb-12 h-auto p-2 bg-secondary/10">
              <TabsTrigger
                value="capabilities"
                className="text-base py-3 data-[state=active]:bg-white data-[state=active]:text-primary"
              >
                <Rocket className="w-4 h-4 mr-2" />
                Capabilities
              </TabsTrigger>
              <TabsTrigger
                value="roi"
                className="text-base py-3 data-[state=active]:bg-white data-[state=active]:text-primary"
              >
                <Calculator className="w-4 h-4 mr-2" />
                ROI Calculator
              </TabsTrigger>
              <TabsTrigger
                value="pilot"
                className="text-base py-3 data-[state=active]:bg-white data-[state=active]:text-primary"
              >
                <Users className="w-4 h-4 mr-2" />
                Start a Pilot
              </TabsTrigger>
            </TabsList>

            {/* Capabilities Tab */}
            <TabsContent value="capabilities" className="mt-0">
              <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
                <h2 className="text-4xl md:text-5xl text-primary font-heading">
                  What you get
                </h2>
                <p className="text-xl text-muted-foreground">
                  Four core capabilities, all in one workspace
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                {capabilities.map((capability, index) => {
                  const Icon = capability.icon;
                  return (
                    <motion.div
                      key={capability.title}
                      initial={{ opacity: 0, y: 30 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.1 * index, duration: 0.6 }}
                    >
                      <Card className="h-full p-6 flex flex-col shadow-elegant hover:shadow-hover transition-smooth hover:-translate-y-1">
                        {/* Icon */}
                        <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                          <Icon className="w-7 h-7 text-secondary" />
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-heading text-primary mb-3">
                          {capability.title}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">
                          {capability.description}
                        </p>

                        {/* Badge */}
                        <Badge
                          className={`w-fit ${
                            capability.badgeVariant === "success"
                              ? "bg-gradient-to-r from-primary to-secondary text-white"
                              : capability.badgeVariant === "beta"
                              ? "bg-secondary text-white"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {capability.badge}
                        </Badge>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </TabsContent>

            {/* ROI Calculator Tab */}
            <TabsContent value="roi" className="mt-0">
              <div className="max-w-5xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  {/* Left content */}
                  <motion.div
                    className="space-y-6"
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8 }}
                  >
                    <h2 className="text-4xl md:text-5xl text-primary leading-tight font-heading">
                      Calculate your <span className="text-secondary">savings</span>
                    </h2>

                    <p className="text-lg text-muted-foreground leading-relaxed">
                      See how WindShift reduces time and costs across your diligence workflow.
                      Adjust the sliders to match your typical deal parameters.
                    </p>

                    <div className="space-y-4 pt-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-secondary text-sm font-bold">✓</span>
                        </div>
                        <p className="text-muted-foreground">Reduce vendor coordination time by 40%</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-secondary text-sm font-bold">✓</span>
                        </div>
                        <p className="text-muted-foreground">Cut document processing from days to hours</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-secondary text-sm font-bold">✓</span>
                        </div>
                        <p className="text-muted-foreground">Lower operational costs by 15%</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Right widget - ROI Calculator */}
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    <Card className="bg-white p-8 space-y-6 shadow-elegant border-2">
                      <h3 className="text-2xl font-heading text-primary">ROI Calculator</h3>

                      <div className="space-y-6">
                        {/* Deal Size */}
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <label className="text-sm font-medium text-muted-foreground">
                              Deal Size (M)
                            </label>
                            <span className="text-sm font-bold text-primary">
                              ${dealSize[0]}M
                            </span>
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
                            <label className="text-sm font-medium text-muted-foreground">
                              Timeline (weeks)
                            </label>
                            <span className="text-sm font-bold text-primary">
                              {timeline[0]} weeks
                            </span>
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
                            <label className="text-sm font-medium text-muted-foreground">
                              Vendor Count
                            </label>
                            <span className="text-sm font-bold text-primary">
                              {vendorCount[0]} vendors
                            </span>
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
                          className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4"
                          key={timeSavings}
                          initial={{ scale: 1 }}
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 0.3 }}
                        >
                          <p className="text-sm text-muted-foreground mb-1">Time Saved</p>
                          <p className="text-3xl font-heading text-primary">{timeSavings} hours</p>
                        </motion.div>

                        <motion.div
                          className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4"
                          key={costSavings}
                          initial={{ scale: 1 }}
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 0.3 }}
                        >
                          <p className="text-sm text-muted-foreground mb-1">Cost Reduction</p>
                          <p className="text-3xl font-heading text-primary">${costSavings}K</p>
                        </motion.div>
                      </div>
                    </Card>
                  </motion.div>
                </div>
              </div>
            </TabsContent>

            {/* Pilot Tab */}
            <TabsContent value="pilot" className="mt-0">
              <div className="max-w-4xl mx-auto text-center space-y-8">
                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8 }}
                >
                  <h2 className="text-4xl md:text-5xl text-primary leading-tight font-heading">
                    Start with a scoped <span className="text-accent">pilot.</span>
                  </h2>

                  <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Bring a live deal or a proof dataset. We configure a lane and ship outputs fast.
                  </p>
                </motion.div>

                {/* Pilot Process Cards */}
                <div className="grid md:grid-cols-3 gap-6 mt-12">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.1, duration: 0.6 }}
                  >
                    <Card className="p-6 space-y-4 text-left h-full">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-heading text-xl">
                        1
                      </div>
                      <h3 className="text-xl font-heading text-primary">Define Scope</h3>
                      <p className="text-muted-foreground text-sm">
                        Choose a live deal or representative dataset. We work with your team to define clear success criteria.
                      </p>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2, duration: 0.6 }}
                  >
                    <Card className="p-6 space-y-4 text-left h-full border-2 border-secondary shadow-hover">
                      <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-heading text-xl">
                        2
                      </div>
                      <h3 className="text-xl font-heading text-primary">Configure & Launch</h3>
                      <p className="text-muted-foreground text-sm">
                        Our team sets up your workspace, configures workflows, and trains your analysts in under 2 weeks.
                      </p>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3, duration: 0.6 }}
                  >
                    <Card className="p-6 space-y-4 text-left h-full">
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-heading text-xl">
                        3
                      </div>
                      <h3 className="text-xl font-heading text-primary">Deliver Results</h3>
                      <p className="text-muted-foreground text-sm">
                        Get board-ready outputs and measure impact. Expand to additional deal teams based on proven results.
                      </p>
                    </Card>
                  </motion.div>
                </div>

                {/* CTA */}
                <motion.div
                  className="pt-8"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  <p className="text-muted-foreground mb-6">
                    Most pilots show measurable impact within 30 days
                  </p>
                </motion.div>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
};
