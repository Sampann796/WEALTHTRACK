/**
 * Shared portfolio aggregation and formatting helpers.
 * Powers Dashboard summary cards, Asset Allocation, My Portfolio table,
 * Portfolio product-wise summary, and Grand Total row.
 */

export function summarizePortfolio(investments = []) {
  let totalInvested = 0;
  let currentValue = 0;
  const productMap = new Map();

  for (const inv of investments) {
    const invested = Number(inv.invested_amount || 0);
    const current = Number(inv.current_value || 0);
    totalInvested += invested;
    currentValue += current;

    const product = inv.investment_product || {};
    const productId = product.id ?? inv.investmentProductId ?? "other";
    const productName = product.name || "Other";
    const productCode = product.code || "OTHER";

    if (!productMap.has(productId)) {
      productMap.set(productId, {
        productId,
        productCode,
        productName,
        holdingsCount: 0,
        investedAmount: 0,
        currentValue: 0,
      });
    }

    const entry = productMap.get(productId);
    entry.holdingsCount += 1;
    entry.investedAmount += invested;
    entry.currentValue += current;
  }

  const profitLoss = currentValue - totalInvested;
  const returnPct = totalInvested > 0 ? (profitLoss / totalInvested) * 100 : 0;

  const byProduct = Array.from(productMap.values())
    .map((item) => {
      const itemPL = item.currentValue - item.investedAmount;
      const itemReturnPct =
        item.investedAmount > 0 ? (itemPL / item.investedAmount) * 100 : 0;
      const allocationPct =
        totalInvested > 0 ? (item.investedAmount / totalInvested) * 100 : 0;

      return {
        ...item,
        profitLoss: itemPL,
        returnPct: itemReturnPct,
        allocationPct,
      };
    })
    .sort((a, b) => b.investedAmount - a.investedAmount);

  return {
    totalInvested,
    currentValue,
    profitLoss,
    returnPct,
    totalHoldings: investments.length,
    byProduct,
  };
}

import { money } from "./constants";

export function formatReturnPct(pct) {
  const safe = Number.isFinite(Number(pct)) ? Number(pct) : 0;
  const sign = safe > 0 ? "+" : "";
  return `${sign}${safe.toFixed(2)}%`;
}

export function formatSignedMoney(amount) {
  const num = Number(amount || 0);
  if (!Number.isFinite(num) || num === 0) {
    return money.format(0);
  }
  if (num > 0) {
    return `+${money.format(num)}`;
  }
  return `-${money.format(Math.abs(num))}`;
}

export function deriveProductMetrics(investedAmount, currentValue) {
  const investedCents = Math.round(Number(investedAmount || 0) * 100);
  const currentCents = Math.round(Number(currentValue || 0) * 100);
  const profitCents = currentCents - investedCents;
  const profitLoss = profitCents / 100;
  const returnPct =
    investedCents > 0
      ? Math.round((profitCents / investedCents) * 10000) / 100
      : 0;
  return { profitLoss, returnPct };
}
