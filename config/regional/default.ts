export type RegionalConfig = {
  currency: string;
  dti: { safe: number; warning: number };
  inflationPct: number;
  mortgage: {
    fixedRatePct: number;
    fixedYears: number;
    floatingRatePct: number;
    provisionPct: number;
  };
  savingsGroupTemplates: readonly string[];
};

export default {
  currency: "USD",
  dti: { safe: 0.3, warning: 0.4 },
  inflationPct: 3.0,
  mortgage: {
    fixedRatePct: 6.5,
    fixedYears: 3,
    floatingRatePct: 11,
    provisionPct: 1,
  },
  savingsGroupTemplates: ["house", "car", "emergency", "wedding", "travel"],
} satisfies RegionalConfig;
