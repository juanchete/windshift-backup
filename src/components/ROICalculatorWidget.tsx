import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { motion } from "framer-motion";

/* ==========================================
   TYPESCRIPT INTERFACES
   ========================================== */
interface ICalculatorResults {
  weeklyBilled: number;
  billedTotal: number;
  internalBase: number;
  internalSavings: number;
  internalWithWS: number;
  savingsPct: number;
  fteDaysSaved: number;
  hoursSaved: number;
}

/* ==========================================
   HELPER FUNCTIONS
   ========================================== */
function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

function fmtMoney(n: number): string {
  return n.toLocaleString(undefined, { maximumFractionDigits: 0 });
}

/* ==========================================
   COMPACT ROI CALCULATOR WIDGET
   For use in TabbedContent two-column layout
   ========================================== */
export const ROICalculatorWidget = () => {
  /* =========================
     1) USER INPUTS (Basic)
     ========================= */
  const [dealSizeM, setDealSizeM] = useState<[number]>([50]);
  const [weeks, setWeeks] = useState<[number]>([4]);
  const [phase, setPhase] = useState<[number]>([1]);
  const [vendorCount, setVendorCount] = useState<[number]>([5]);

  /* =========================
     2) ASSUMPTIONS/CONSTANTS
     ========================= */
  const INTERNAL_TO_BILLED_RATIO = 0.34;
  const MAX_INTERNAL_SAVINGS = 0.50;
  const FTE_SAVED_AT_4W_FULL = 63;
  const MIN_WEEKLY = 60_000;
  const MAX_WEEKLY = 300_000;

  /* =========================
     3) CORE CALCULATION
     ========================= */
  const maturityFactor = 0.2 * phase[0];
  const savingsPct = MAX_INTERNAL_SAVINGS * maturityFactor;

  const weeklyBilledRaw = 40448 * Math.pow(dealSizeM[0], 0.23137821315975918);
  const weeklyBilled = clamp(weeklyBilledRaw, MIN_WEEKLY, MAX_WEEKLY);

  const billedTotal = weeklyBilled * weeks[0];
  const internalBase = billedTotal * INTERNAL_TO_BILLED_RATIO;

  const internalSavings = internalBase * savingsPct;
  const internalWithWS = internalBase - internalSavings;

  const fteDaysSaved = (FTE_SAVED_AT_4W_FULL * (weeks[0] / 4)) * maturityFactor;
  const hoursSaved = fteDaysSaved * 8;

  /* =========================
     4) RENDER (COMPACT VERSION)
     ========================= */
  return (
    <div className="space-y-3 sm:space-y-4">
      {/* WINDSHIFT PLATFORM MATURITY - TOP SECTION */}
      <div className="space-y-2 sm:space-y-3">
        <h3 className="text-[11px] sm:text-xs md:text-sm lg:text-base xl:text-lg font-heading text-primary text-center">
          Windshift Platform Maturity
        </h3>

        <div className="space-y-1 sm:space-y-1.5">
          <div className="flex justify-between">
            <label className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm font-medium text-muted-foreground">
              Platform Maturity
            </label>
            <span className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm font-bold text-primary">
              Phase {phase[0]}
            </span>
          </div>
          <Slider
            value={phase}
            onValueChange={setPhase}
            min={1}
            max={5}
            step={1}
            className="w-full"
          />
          <p className="text-[8px] sm:text-[9px] md:text-[10px] lg:text-xs text-muted-foreground">
            {Math.round(savingsPct * 100)}% savings achievable
          </p>
        </div>
      </div>

      {/* WINDSHIFT SAVINGS CALCULATOR - DIVIDER & TITLE */}
      <div className="pt-2 sm:pt-3 border-t border-border">
        <h3 className="text-[11px] sm:text-xs md:text-sm lg:text-base xl:text-lg font-heading text-primary text-center mb-2 sm:mb-3">
          Windshift Savings Calculator
        </h3>
      </div>

      {/* REMAINING INPUTS */}
      <div className="space-y-2 sm:space-y-3 md:space-y-4">
        <div className="space-y-1 sm:space-y-1.5">
          <div className="flex justify-between">
            <label className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm font-medium text-muted-foreground">
              Deal Size ($M)
            </label>
            <span className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm font-bold text-primary">
              ${fmtMoney(dealSizeM[0])}M
            </span>
          </div>
          <Slider
            value={dealSizeM}
            onValueChange={setDealSizeM}
            min={30}
            max={3000}
            step={10}
            className="w-full"
          />
        </div>

        <div className="space-y-1 sm:space-y-1.5">
          <div className="flex justify-between">
            <label className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm font-medium text-muted-foreground">
              Timeline (weeks)
            </label>
            <span className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm font-bold text-primary">
              {weeks[0]} weeks
            </span>
          </div>
          <Slider
            value={weeks}
            onValueChange={setWeeks}
            min={3}
            max={6}
            step={1}
            className="w-full"
          />
        </div>

        <div className="space-y-1 sm:space-y-1.5">
          <div className="flex justify-between">
            <label className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm font-medium text-muted-foreground">
              Vendors
            </label>
            <span className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm font-bold text-primary">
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

      {/* RESULTS */}
      <div className="pt-2 sm:pt-3 border-t border-border space-y-1.5 sm:space-y-2">
        {/* Internal Savings */}
        <motion.div
          className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-2 sm:p-2.5 md:p-3 border border-primary/20"
          key={internalSavings}
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-[9px] sm:text-[10px] md:text-xs text-muted-foreground mb-0.5">
            Internal Cost Savings
          </p>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl font-heading text-primary">
            ${fmtMoney(internalSavings)}
          </p>
          <p className="text-[8px] sm:text-[9px] md:text-[10px] text-muted-foreground mt-0.5">
            {Math.round(savingsPct * 100)}% reduction from baseline
          </p>
        </motion.div>

        {/* Time Savings */}
        <motion.div
          className="bg-gradient-to-r from-secondary/10 to-accent/10 rounded-lg p-2 sm:p-2.5 md:p-3 border border-secondary/20"
          key={fteDaysSaved}
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-[9px] sm:text-[10px] md:text-xs text-muted-foreground mb-0.5">
            Time Saved
          </p>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl font-heading text-secondary">
            {Math.round(fteDaysSaved)} FTE days
          </p>
          <p className="text-[8px] sm:text-[9px] md:text-[10px] text-muted-foreground mt-0.5">
            ~{Math.round(hoursSaved)} hours
          </p>
        </motion.div>

        {/* Baseline Cost (subtle reference) */}
        <div className="pt-1.5 sm:pt-2 border-t border-border/50">
          <div className="flex justify-between items-baseline text-[8px] sm:text-[9px] md:text-[10px] text-muted-foreground">
            <span>Internal baseline cost:</span>
            <span className="font-semibold">${fmtMoney(internalBase)}</span>
          </div>
          <div className="flex justify-between items-baseline text-[8px] sm:text-[9px] md:text-[10px] text-muted-foreground">
            <span>With WindShift:</span>
            <span className="font-semibold text-accent">${fmtMoney(internalWithWS)}</span>
          </div>
        </div>
      </div>

      {/* Methodology note */}
      <details className="text-[8px] sm:text-[9px] md:text-[10px]">
        <summary className="cursor-pointer text-muted-foreground hover:text-primary transition-smooth">
          How this is calculated
        </summary>
        <div className="mt-1.5 sm:mt-2 space-y-0.5 sm:space-y-1 text-muted-foreground pl-2 border-l-2 border-primary/20">
          <p>• Weekly billed ≈ 40,448 × (dealSizeM)^0.231, clamped $60k–$300k</p>
          <p>• Internal baseline = billed × 34%</p>
          <p>• Savings% = 50% × phase factor (phase 1=10%, 5=50%)</p>
          <p>• FTE days = 63 × (weeks/4) × phase factor</p>
        </div>
      </details>
    </div>
  );
};
