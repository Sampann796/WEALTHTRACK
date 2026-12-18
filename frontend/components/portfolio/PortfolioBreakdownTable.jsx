import { ALLOCATION_COLORS, money } from "../../lib/constants";
import { formatReturnPct, formatSignedMoney } from "../../lib/portfolio";

/**
 * PortfolioBreakdownTable — Responsive product-wise financial table
 * with Grand Total footer, shared by Dashboard and Portfolio pages.
 */
export default function PortfolioBreakdownTable({
  rows = [],
  summary,
  showHoldings = false,
}) {
  const totalHoldings = rows.reduce(
    (acc, row) => acc + Number(row.holdings_count || 0),
    0
  );
  const totalInvested = Number(summary?.total_invested ?? 0);
  const currentValue = Number(summary?.current_value ?? 0);
  const totalProfit = Number(summary?.total_profit ?? 0);
  const absoluteReturnPct = Number(summary?.absolute_return_pct ?? 0);

  const profitColor = (val) => {
    const num = Number(val || 0);
    if (num > 0) return "text-emerald-600";
    if (num < 0) return "text-red-600";
    return "text-slateblue";
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[540px] text-left text-[11px]">
        <thead>
          <tr className="border-b border-slateblue/[.08] text-[9px] font-bold uppercase tracking-[.12em] text-slateblue/45">
            <th className="pb-3 pr-3">Product</th>
            {showHoldings && <th className="pb-3 pr-3 text-right">Holdings</th>}
            <th className="pb-3 pr-3 text-right">Total Invested</th>
            <th className="pb-3 pr-3 text-right">Current Value</th>
            <th className="pb-3 pr-3 text-right">Profit / Loss</th>
            <th className="pb-3 text-right">Return %</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E8ECEB] tabular-nums">
          {rows.map((row, idx) => (
            <tr
              key={row.product_id ?? row.code ?? idx}
              className="transition hover:bg-paper/60"
            >
              <td className="py-3.5 pr-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor:
                        ALLOCATION_COLORS[idx % ALLOCATION_COLORS.length],
                    }}
                  />
                  <span className="font-semibold text-slateblue">
                    {row.name}
                  </span>
                  {row.code && (
                    <span className="rounded-md bg-paper px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-slateblue/60">
                      {row.code}
                    </span>
                  )}
                </div>
              </td>
              {showHoldings && (
                <td className="py-3.5 pr-3 text-right font-medium text-slateblue/75">
                  {row.holdings_count}
                </td>
              )}
              <td className="py-3.5 pr-3 text-right text-slateblue/80">
                {money.format(Number(row.invested_amount || 0))}
              </td>
              <td className="py-3.5 pr-3 text-right font-semibold text-slateblue">
                {money.format(Number(row.current_value || 0))}
              </td>
              <td
                className={`py-3.5 pr-3 text-right font-semibold ${profitColor(
                  row.profit_loss
                )}`}
              >
                {formatSignedMoney(row.profit_loss)}
              </td>
              <td
                className={`py-3.5 text-right font-semibold ${profitColor(
                  row.return_pct
                )}`}
              >
                {formatReturnPct(row.return_pct)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-slateblue/15 bg-paper/70 font-bold text-slateblue tabular-nums">
            <td className="py-3.5 pr-3">Grand Total</td>
            {showHoldings && (
              <td className="py-3.5 pr-3 text-right">{totalHoldings}</td>
            )}
            <td className="py-3.5 pr-3 text-right">
              {money.format(totalInvested)}
            </td>
            <td className="py-3.5 pr-3 text-right">
              {money.format(currentValue)}
            </td>
            <td
              className={`py-3.5 pr-3 text-right ${profitColor(totalProfit)}`}
            >
              {formatSignedMoney(totalProfit)}
            </td>
            <td
              className={`py-3.5 text-right ${profitColor(absoluteReturnPct)}`}
            >
              {formatReturnPct(absoluteReturnPct)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
