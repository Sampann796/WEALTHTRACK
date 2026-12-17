import {
  Activity,
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  Percent,
  Plus,
  WalletCards,
} from "lucide-react";
import MetricCard from "../ui/MetricCard";
import ProductSection from "../products/ProductSection";
import { money } from "../../lib/constants";
import { formatReturnPct } from "../../lib/portfolio";

const ALLOCATION_COLORS = [
  "#168578",
  "#344256",
  "#D987A1",
  "#0284C7",
  "#D97706",
  "#7C3AED",
];

function AssetDonut({ items, totalInvested }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let cumulativePct = 0;

  return (
    <div className="relative mx-auto flex h-40 w-40 shrink-0 items-center justify-center">
      <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="transparent"
          stroke="#F5F7F5"
          strokeWidth="16"
        />
        {items.map((item, idx) => {
          const pct = Math.max(item.allocationPct, 0);
          const dashLength = (pct / 100) * circumference;
          const dashOffset = -(cumulativePct / 100) * circumference;
          cumulativePct += pct;
          return (
            <circle
              key={item.productId}
              cx="70"
              cy="70"
              r={radius}
              fill="transparent"
              stroke={ALLOCATION_COLORS[idx % ALLOCATION_COLORS.length]}
              strokeWidth="16"
              strokeDasharray={`${dashLength} ${circumference}`}
              strokeDashoffset={dashOffset}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-[10px] font-medium text-slateblue/50">
          Invested
        </span>
        <span className="mt-0.5 text-[13px] font-semibold text-slateblue tabular-nums">
          {money.format(totalInvested)}
        </span>
      </div>
    </div>
  );
}

/**
 * OverviewTab — Consolidated dashboard showing 4 summary cards,
 * Asset Allocation (by invested amount), My Portfolio table, and Product universe.
 */
export default function OverviewTab({
  products,
  productsLoading,
  productsError,
  summary,
  investmentsLoading = false,
  onAdd,
  onNavigate,
  onRetryProducts,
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
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.17em] text-teal">
            {/* <span className="h-1.5 w-1.5 rounded-full bg-rose" /> */}
            Overview
          </div>
          <h1 className="display mt-1 text-[27px] font-medium tracking-[-.03em] text-slateblue md:text-[32px]">
            Your financial canvas
          </h1>
          <p className="mt-1 text-[13px] text-slateblue/50">
            A considered view of what you're building.
          </p>
        </div>

        <div className="flex items-center gap-1.5 rounded-lg border border-slateblue/10 bg-white px-3 py-2 text-[9px] font-semibold text-slateblue/50">
        <CalendarDays size={13} className="text-teal" />
        As of {new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}
      </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total invested"
          value={investmentsLoading && !hasHoldings ? "…" : money.format(totalInvested)}
          detail="Cumulative principal invested"
          icon={ArrowDownLeft}
          tone="slate"
        />
        <MetricCard
          label="Current portfolio value"
          value={investmentsLoading && !hasHoldings ? "…" : money.format(currentValue)}
          detail={
            hasHoldings
              ? `${totalHoldings} active holding${totalHoldings === 1 ? "" : "s"}`
              : "No active holdings yet"
          }
          icon={WalletCards}
          tone="teal"
        />
        <MetricCard
          label="Total profit / loss"
          value={investmentsLoading && !hasHoldings ? "…" : money.format(profitLoss)}
          detail={profitLoss >= 0 ? "Net unrealized gain" : "Net unrealized loss"}
          icon={ArrowUpRight}
          tone={profitLoss >= 0 ? "teal" : "rose"}
        />
        <MetricCard
          label="Absolute return (%)"
          value={investmentsLoading && !hasHoldings ? "…" : formatReturnPct(returnPct)}
          detail="Overall return on invested capital"
          icon={Percent}
          tone={returnPct >= 0 ? "teal" : "rose"}
        />
      </div>

      {!hasHoldings && !investmentsLoading && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slateblue/[.08] bg-white p-6 shadow-soft">
          <div>
            <h2 className="display text-[18px] font-medium text-slateblue">
              No investments yet. Start building your portfolio today.
            </h2>
            <p className="mt-1 text-[11px] text-slateblue/55">
              Add your first holding to see asset allocation, returns, and consolidated portfolio tracking.
            </p>
          </div>
          <button
            onClick={onAdd}
            className="inline-flex items-center gap-2 rounded-lg bg-deepteal px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-deepteal/90"
          >
            <Plus size={14} />
            Add Your First Investment
          </button>
        </div>
      )}

      <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_1.35fr]">
        <div className="rounded-2xl border border-slateblue/[.08] bg-white p-5 shadow-soft">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="display text-[16px] font-medium text-slateblue">
                Asset allocation
              </h3>
              <p className="mt-0.5 text-[11px] text-slateblue/45">
                Based on invested capital by product
              </p>
            </div>
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-teal/10 text-teal">
              <Activity size={15} />
            </div>
          </div>

          {!hasHoldings ? (
            <div className="mt-6 rounded-xl border border-dashed border-slateblue/15 bg-paper/50 p-6 text-center text-[11px] text-slateblue/50">
              No allocation data yet. Add an investment to see how your capital is distributed.
            </div>
          ) : (
            <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row">
              <AssetDonut items={byProduct} totalInvested={totalInvested} />
              <div className="w-full space-y-2.5">
                {byProduct.map((item, idx) => (
                  <div
                    key={item.productId}
                    className="flex items-center justify-between gap-3 text-[12px]"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{
                          backgroundColor:
                            ALLOCATION_COLORS[idx % ALLOCATION_COLORS.length],
                        }}
                      />
                      <span className="truncate font-medium text-slateblue">
                        {item.productName}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 text-right tabular-nums">
                      <span className="text-slateblue/60">
                        {money.format(item.investedAmount)}
                      </span>
                      <span className="w-12 font-semibold text-slateblue">
                        {item.allocationPct.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slateblue/[.08] bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="display text-[16px] font-medium text-slateblue">
                My Portfolio
              </h3>
              <p className="mt-0.5 text-[11px] text-slateblue/45">
                Consolidated summary by product
              </p>
            </div>
            {onNavigate && (
              <button
                onClick={() => onNavigate("Portfolio")}
                className="text-[11px] font-semibold text-teal hover:underline"
              >
                View full portfolio →
              </button>
            )}
          </div>

          {!hasHoldings ? (
            <div className="mt-6 rounded-xl border border-dashed border-slateblue/15 bg-paper/50 p-6 text-center text-[11px] text-slateblue/50">
              Your product-wise portfolio summary will appear here once you add an investment.
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-[11px]">
                <thead>
                  <tr className="border-b border-slateblue/[.08] text-[9px] font-bold uppercase tracking-[.12em] text-slateblue/45">
                    <th className="pb-2.5 pr-3">Product</th>
                    <th className="pb-2.5 pr-3 text-right">Invested</th>
                    <th className="pb-2.5 pr-3 text-right">Current</th>
                    <th className="pb-2.5 pr-3 text-right">Profit/Loss</th>
                    <th className="pb-2.5 text-right">Return</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8ECEB] tabular-nums">
                  {byProduct.map((row) => (
                    <tr key={row.productId} className="transition hover:bg-paper/60">
                      <td className="py-3 pr-3 font-semibold text-slateblue">
                        {row.productName}
                      </td>
                      <td className="py-3 pr-3 text-right text-slateblue/75">
                        {money.format(row.investedAmount)}
                      </td>
                      <td className="py-3 pr-3 text-right font-semibold text-slateblue">
                        {money.format(row.currentValue)}
                      </td>
                      <td
                        className={`py-3 pr-3 text-right font-semibold ${
                          row.profitLoss >= 0 ? "text-teal" : "text-rose"
                        }`}
                      >
                        {money.format(row.profitLoss)}
                      </td>
                      <td
                        className={`py-3 text-right font-semibold ${
                          row.returnPct >= 0 ? "text-teal" : "text-rose"
                        }`}
                      >
                        {formatReturnPct(row.returnPct)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_.8fr]">
        <div className="rounded-2xl border border-slateblue/[.08] bg-white p-5 shadow-soft">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="display text-[16px] font-medium text-slateblue">
                Portfolio performance
              </h3>
              <p className="mt-0.5 text-[11px] text-slateblue/45">
                Your value over time
              </p>
            </div>
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-rose/10 text-rose">
              <Activity size={15} />
            </div>
          </div>

          <div className="mt-5 grid h-[175px] place-items-center rounded-xl border border-dashed border-slateblue/15 bg-paper/50 px-5 text-center">
            <div>
              <div className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-white text-slateblue/35 shadow-sm">
                <Activity size={16} />
              </div>
              <div className="mt-2 text-[10px] font-semibold text-slateblue/60">
                Your chart will take shape here
              </div>
              <p className="mt-1 max-w-[250px] text-[9px] leading-4 text-slateblue/40">
                Performance data will appear when the API can return your
                holdings.
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-[8px] text-slateblue/35">
            <span>1M</span>
            <span>3M</span>
            <span>6M</span>
            <span>1Y</span>
            <span>ALL</span>
          </div>
        </div>

        <ProductSection
          products={products}
          loading={productsLoading}
          error={productsError}
          onRetry={onRetryProducts}
        />
      </div>
    </>
  );
}
