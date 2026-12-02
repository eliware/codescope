import calculateUsageCostBreakdown from "./cost-breakdown.mjs";

function calculateUsageCost(model, usage) {
  return calculateUsageCostBreakdown(model, usage).estimated_cost_usd;
}

export { calculateUsageCost as default };
