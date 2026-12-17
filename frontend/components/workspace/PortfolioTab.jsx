import { Plus, RefreshCw } from "lucide-react";
import { money } from "../../lib/constants";
import { formatReturnPct } from "../../lib/portfolio";

/**
 * PortfolioTab — Consolidated product-wise portfolio summary with Grand Total row.
 * Uses the same `summary` object from `summarizePortfolio` as the Dashboard.
 */
export default function PortfolioTab({
  summary,
  loading = false,
  error = "",
  onRetry,
  onAdd,
}) {
  const {
    totalInvested = 0,
    currentValue = 0,
    profitLoss = 0,
    returnPct = 0,
    totalHoldings = 0,
    byProduct = [],
  } = summary || {};
  const hasHoldings = totalHoldings > 0;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[.17em] text-teal">
            Consolidated view
          </div>
          <h1 className="display mt-1 text-[28px] font-medium text-slateblue">
            Portfolio
          </h1>
          <p className="mt-1 text-[11px] text-slateblue/50">
            Product-wise holdings summary and overall portfolio performance.
          </p>
        </div>

        <button
          onClick={onAdd}
          className="flex items-center gap-2 rounded-lg bg-deepteal px-3 py-2.5 text-[10px] font-semibold text-white transition hover:bg-deepteal/90"
        >
          <Plus size={14} />
          Add investment
        </button>
      </div>

      {loading && !hasHoldings ? (
        <div className="h-48 animate-pulse rounded-2xl border border-slateblue/[.08] bg-white p-5 shadow-soft" />
      ) : error && !hasHoldings ? (
        <div className="rounded-2xl border border-rose/25 bg-white p-6 shadow-soft">
          <p className="text-[12px] font-semibold text-slateblue">
            Could not load portfolio summary
          </p>
          <p className="mt-1 text-[11px] text-slateblue/60">{error}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slateblue/10 px-4 py-2 text-[10px] font-semibold text-slateblue hover:bg-paper"
            >
              <RefreshCw size={13} />
              Try again
            </button>
          )}
        </div>
      ) : !hasHoldings ? (
        <div className="rounded-2xl border border-slateblue/[.08] bg-white p-8 text-center shadow-soft">
          <h2 className="display text-[18px] font-medium text-slateblue">
            No investments yet. Start building your portfolio today.
          </h2>
          <p className="mt-1 text-[11px] text-slateblue/55">
            Total Invested: ₹0 · Current Value: ₹0 · Profit/Loss: ₹0 · Return: 0.00%
          </p>
          <button
            onClick={onAdd}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-deepteal px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-deepteal/90"
          >
            <Plus size={14} />
            Add Your First Investment
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-slateblue/[.08] bg-white p-5 shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px]">
              <thead>
                <tr className="border-b border-slateblue/[.08] text-[9px] font-bold uppercase tracking-[.12em] text-slateblue/45">
                  <th className="pb-3 pr-3">Product Name</th>
                  <th className="pb-3 pr-3 text-right">Holdings</th>
                  <th className="pb-3 pr-3 text-right">Total Invested</th>
                  <th className="pb-3 pr-3 text-right">Total Current Value</th>
                  <th className="pb-3 pr-3 text-right">Profit / Loss</th>
                  <th className="pb-3 text-right">Return (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slateblue/[.06]">
                {byProduct.map((row) => (
                  <tr key={row.productId}>
                    <td className="py-3.5 pr-3 font-semibold text-slateblue">
                      {row.productName}
                    </td>
                    <td className="py-3.5 pr-3 text-right text-slateblue/70">
                      {row.holdingsCount}
                    </td>
                    <td className="py-3.5 pr-3 text-right text-slateblue/75">
                      {money.format(row.investedAmount)}
                    </td>
                    <td className="py-3.5 pr-3 text-right font-semibold text-slateblue">
                      {money.format(row.currentValue)}
                    </td>
                    <td
                      className={`py-3.5 pr-3 text-right font-semibold ${
                        row.profitLoss >= 0 ? "text-teal" : "text-rose"
                      }`}
                    >
                      {money.format(row.profitLoss)}
                    </td>
                    <td
                      className={`py-3.5 text-right font-semibold ${
                        row.returnPct >= 0 ? "text-teal" : "text-rose"
                      }`}
                    >
                      {formatReturnPct(row.returnPct)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-slateblue/15 bg-paper/60 font-bold text-slateblue">
                  <td className="py-3.5 pr-3">Grand Total</td>
                  <td className="py-3.5 pr-3 text-right">{totalHoldings}</td>
                  <td className="py-3.5 pr-3 text-right">
                    {money.format(totalInvested)}
                  </td>
                  <td className="py-3.5 pr-3 text-right">
                    {money.format(currentValue)}
                  </td>
                  <td
                    className={`py-3.5 pr-3 text-right ${
                      profitLoss >= 0 ? "text-teal" : "text-rose"
                    }`}
                  >
                    {money.format(profitLoss)}
                  </td>
                  <td
                    className={`py-3.5 text-right ${
                      returnPct >= 0 ? "text-teal" : "text-rose"
                    }`}
                  >
                    {formatReturnPct(returnPct)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
