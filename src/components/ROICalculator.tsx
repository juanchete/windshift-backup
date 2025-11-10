import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

/* ==========================================
   TYPESCRIPT INTERFACES
   ========================================== */
interface ICalculatorInputs {
  dealSizeM: [number];
  weeks: [number];
  phase: [number];
  vendorCount: [number];
  expertsPerVendor: [number];
  costPerInterview: [number];
  surveySpend: [number];
  exchangeDiscountPct: [number];
}

interface ICalculatorResults {
  weeklyBilled: number;
  billedTotal: number;
  internalBase: number;
  internalSavings: number;
  internalWithWS: number;
  savingsPct: number;
  fteDaysSaved: number;
  hoursSaved: number;
  expertSpendBaseline: number;
  exchangeSavings: number;
  expertSpendWithExchange: number;
  totalSavings: number;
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
   MAIN COMPONENT
   ========================================== */
export const ROICalculator = () => {
  /* =========================
     1) USER INPUTS (Basic)
     ========================= */
  const [dealSizeM, setDealSizeM] = useState<[number]>([50]);
  const [weeks, setWeeks] = useState<[number]>([4]);
  const [phase, setPhase] = useState<[number]>([1]);
  const [vendorCount, setVendorCount] = useState<[number]>([5]);

  /* =========================
     2) USER INPUTS (Advanced)
     ========================= */
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [expertsPerVendor, setExpertsPerVendor] = useState<[number]>([6]);
  const [costPerInterview, setCostPerInterview] = useState<[number]>([900]);
  const [surveySpend, setSurveySpend] = useState<[number]>([15000]);
  const [exchangeDiscountPct, setExchangeDiscountPct] = useState<[number]>([20]);

  /* =========================
     3) ASSUMPTIONS/CONSTANTS
     ========================= */
  const INTERNAL_TO_BILLED_RATIO = 0.34;
  const MAX_INTERNAL_SAVINGS = 0.50;
  const FTE_SAVED_AT_4W_FULL = 63;
  const MIN_WEEKLY = 60_000;
  const MAX_WEEKLY = 300_000;

  /* =========================
     4) CORE CALCULATION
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
     5) ADVANCED CALCULATION
     ========================= */
  const expertSpendBaseline =
    vendorCount[0] * expertsPerVendor[0] * costPerInterview[0] + surveySpend[0];

  const exchangeSavings = expertSpendBaseline * (exchangeDiscountPct[0] / 100);
  const expertSpendWithExchange = expertSpendBaseline - exchangeSavings;

  const totalSavings = internalSavings + (showAdvanced ? exchangeSavings : 0);

  /* =========================
     6) ANIMATION VARIANTS
     ========================= */
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  /* =========================
     7) RENDER
     ========================= */
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* BASIC INPUTS */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
      >
        <motion.div variants={itemVariants} className="space-y-3">
          <div className="flex justify-between items-baseline">
            <label className="text-sm sm:text-base font-body text-muted-foreground">
              Deal size ($M)
            </label>
            <span className="text-sm sm:text-base font-bold text-primary">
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
          <p className="text-xs text-muted-foreground">Range: $30M–$3B</p>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-3">
          <div className="flex justify-between items-baseline">
            <label className="text-sm sm:text-base font-body text-muted-foreground">
              Timeline (weeks)
            </label>
            <span className="text-sm sm:text-base font-bold text-primary">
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
          <p className="text-xs text-muted-foreground">Range: 3–6 weeks</p>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-3">
          <div className="flex justify-between items-baseline">
            <label className="text-sm sm:text-base font-body text-muted-foreground">
              Platform maturity phase
            </label>
            <span className="text-sm sm:text-base font-bold text-primary">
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
          <p className="text-xs text-muted-foreground">
            Phase {phase[0]} → {Math.round(savingsPct * 100)}% internal savings achievable
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-3">
          <div className="flex justify-between items-baseline">
            <label className="text-sm sm:text-base font-body text-muted-foreground">
              Vendors to coordinate
            </label>
            <span className="text-sm sm:text-base font-bold text-primary">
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
          <p className="text-xs text-muted-foreground">Range: 1–15 vendors</p>
        </motion.div>
      </motion.div>

      {/* CORE RESULTS */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-4 sm:p-6 shadow-elegant border border-primary/20"
        >
          <p className="text-xs sm:text-sm text-muted-foreground mb-1">
            Estimated billed advisor spend
          </p>
          <p className="text-xl sm:text-2xl md:text-3xl font-heading text-primary">
            ${fmtMoney(billedTotal)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            ≈ ${fmtMoney(weeklyBilled)} / week × {weeks[0]} weeks
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-r from-secondary/10 to-accent/10 rounded-xl p-4 sm:p-6 shadow-elegant border border-secondary/20"
        >
          <p className="text-xs sm:text-sm text-muted-foreground mb-1">
            Internal cost baseline (today)
          </p>
          <p className="text-xl sm:text-2xl md:text-3xl font-heading text-secondary">
            ${fmtMoney(internalBase)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">Assumes ~34% of billed</p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-r from-accent/20 to-accent/10 rounded-xl p-4 sm:p-6 shadow-elegant border border-accent/40"
        >
          <p className="text-xs sm:text-sm text-muted-foreground mb-1">
            Internal cost with WindShift
          </p>
          <p className="text-xl sm:text-2xl md:text-3xl font-heading text-primary">
            ${fmtMoney(internalWithWS)}
          </p>
          <p className="text-xs text-accent/80 font-semibold mt-1">
            Savings: ${fmtMoney(internalSavings)} ({Math.round(savingsPct * 100)}%)
          </p>
        </motion.div>
      </motion.div>

      {/* TIME SAVINGS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-4 sm:p-6 shadow-elegant border border-primary/10"
      >
        <p className="text-sm text-muted-foreground mb-1">Time saved</p>
        <p className="text-2xl sm:text-3xl font-heading text-primary">
          ~{Math.round(fteDaysSaved)} FTE days (~{Math.round(hoursSaved)} hours)
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Scaled from ~63 FTE days saved for a 4-week project at full maturity
        </p>
      </motion.div>

      {/* ADVANCED TOGGLE */}
      <div className="flex items-center gap-3 pt-2">
        <input
          id="advToggle"
          type="checkbox"
          checked={showAdvanced}
          onChange={(e) => setShowAdvanced(e.target.checked)}
          className="w-4 h-4 text-secondary bg-gray-100 border-gray-300 rounded focus:ring-secondary"
        />
        <label htmlFor="advToggle" className="text-sm font-body text-muted-foreground cursor-pointer">
          Advanced: add expert-network & survey spend with Exchange savings
        </label>
      </div>

      {/* ADVANCED SECTION */}
      {showAdvanced && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* ADVANCED INPUTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-4 border-t border-border">
            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <label className="text-sm sm:text-base font-body text-muted-foreground">
                  Experts per vendor
                </label>
                <span className="text-sm sm:text-base font-bold text-primary">
                  {expertsPerVendor[0]}
                </span>
              </div>
              <Slider
                value={expertsPerVendor}
                onValueChange={setExpertsPerVendor}
                min={2}
                max={15}
                step={1}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">Range: 2–15 experts</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <label className="text-sm sm:text-base font-body text-muted-foreground">
                  Cost per interview ($)
                </label>
                <span className="text-sm sm:text-base font-bold text-primary">
                  ${fmtMoney(costPerInterview[0])}
                </span>
              </div>
              <Slider
                value={costPerInterview}
                onValueChange={setCostPerInterview}
                min={500}
                max={1500}
                step={50}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">Range: $500–$1,500</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <label className="text-sm sm:text-base font-body text-muted-foreground">
                  Survey spend ($)
                </label>
                <span className="text-sm sm:text-base font-bold text-primary">
                  ${fmtMoney(surveySpend[0])}
                </span>
              </div>
              <Slider
                value={surveySpend}
                onValueChange={setSurveySpend}
                min={0}
                max={50000}
                step={1000}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">Range: $0–$50,000</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <label className="text-sm sm:text-base font-body text-muted-foreground">
                  Exchange discount (%)
                </label>
                <span className="text-sm sm:text-base font-bold text-primary">
                  {exchangeDiscountPct[0]}%
                </span>
              </div>
              <Slider
                value={exchangeDiscountPct}
                onValueChange={setExchangeDiscountPct}
                min={0}
                max={30}
                step={1}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Marketplace rate compression & negotiated fees
              </p>
            </div>
          </div>

          {/* ADVANCED RESULTS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-4 sm:p-6 shadow-elegant border border-primary/20">
              <p className="text-xs sm:text-sm text-muted-foreground mb-1">
                Expert/survey spend (baseline)
              </p>
              <p className="text-xl sm:text-2xl md:text-3xl font-heading text-primary">
                ${fmtMoney(expertSpendBaseline)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {vendorCount[0]} vendors × {expertsPerVendor[0]} experts + survey
              </p>
            </div>

            <div className="bg-gradient-to-r from-secondary/10 to-accent/10 rounded-xl p-4 sm:p-6 shadow-elegant border border-secondary/20">
              <p className="text-xs sm:text-sm text-muted-foreground mb-1">
                With Exchange (after discount)
              </p>
              <p className="text-xl sm:text-2xl md:text-3xl font-heading text-secondary">
                ${fmtMoney(expertSpendWithExchange)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Discount: {exchangeDiscountPct[0]}%
              </p>
            </div>

            <div className="bg-gradient-to-r from-accent/20 to-accent/10 rounded-xl p-4 sm:p-6 shadow-elegant border border-accent/40">
              <p className="text-xs sm:text-sm text-muted-foreground mb-1">
                Added savings from Exchange
              </p>
              <p className="text-xl sm:text-2xl md:text-3xl font-heading text-primary">
                ${fmtMoney(exchangeSavings)}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* TOTAL SAVINGS CARD */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="bg-gradient-to-r from-accent/30 to-accent/20 rounded-xl p-6 sm:p-8 shadow-hover border-2 border-accent"
      >
        <p className="text-sm text-muted-foreground mb-2">Total savings shown</p>
        <p className="text-3xl sm:text-4xl md:text-5xl font-heading text-primary">
          ${fmtMoney(totalSavings)}
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          Internal {showAdvanced && "+ Exchange"}
        </p>
      </motion.div>

      {/* DISCLOSURE */}
      <details className="text-xs sm:text-sm">
        <summary className="cursor-pointer text-muted-foreground hover:text-primary transition-smooth font-body">
          How this is calculated
        </summary>
        <div className="mt-3 space-y-2 text-muted-foreground pl-4 border-l-2 border-primary/20">
          <p>• Weekly billed ≈ 40,448 × (dealSizeM)^0.231, clamped to $60k–$300k</p>
          <p>• Internal baseline = billed × 34% (calibration)</p>
          <p>• Internal savings% = 50% × phaseFactor, where phaseFactor = 0.2 × phase (1..5)</p>
          <p>• FTE days saved = 63 × (weeks/4) × phaseFactor</p>
          <p>• Advanced: Expert/survey baseline = vendors × experts/vendor × $/interview + survey</p>
          <p>• Exchange savings = baseline × (discount%)</p>
        </div>
      </details>
    </div>
  );
};
