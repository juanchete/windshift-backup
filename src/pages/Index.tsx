import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { DayOneValue } from "@/components/DayOneValue";
import { WhatYouGet } from "@/components/WhatYouGet";
import { ProofAndCTA } from "@/components/ProofAndCTA";

const Index = () => {
  return (
    <>
      <Navigation />
      <main className="overflow-x-hidden">
        <Hero />
        <Problem />
        <Solution />
        <DayOneValue />
        <WhatYouGet />
        <ProofAndCTA />
      </main>
    </>
  );
};

export default Index;
