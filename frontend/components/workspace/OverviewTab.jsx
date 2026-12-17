import {
  Activity,
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  WalletCards,
} from "lucide-react";
import EmptyPortfolio from "../ui/EmptyPortfolio";
import MetricCard from "../ui/MetricCard";
import ProductSection from "../products/ProductSection";
import { money } from "../../lib/constants";

/**
 * OverviewTab — Default workspace dashboard showing summary metric cards,
 * the onboarding EmptyPortfolio banner, a performance chart placeholder, and the product universe.
 */
export default function OverviewTab({
  products,
  productsLoading,
  productsError,
  activeProductsCount,
  investments = [],
  investmentsLoading = false,
  authenticated,
  onAdd,
  onRetryProducts,
}) {
  const totalInvested = investments.reduce(
    (sum, inv) => sum + Number(inv.invested_amount || 0),
    0
  );
  const portfolioValue = investments.reduce(
    (sum, inv) => sum + Number(inv.current_value || 0),
    0
  );
  const returns = portfolioValue - totalInvested;
  const returnPct =
    totalInvested > 0 ? ((returns / totalInvested) * 100).toFixed(1) : "0.0";
  const hasHoldings = investments.length > 0;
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
          label="Portfolio value"
          value={investmentsLoading && !hasHoldings ? "…" : money.format(portfolioValue)}
          detail={
            hasHoldings
              ? `${investments.length} active holding${investments.length === 1 ? "" : "s"}`
              : "No active holdings yet"
          }
          icon={WalletCards}
          tone="teal"
        />
        <MetricCard
          label="Total invested"
          value={investmentsLoading && !hasHoldings ? "…" : money.format(totalInvested)}
          detail="Cumulative principal invested"
          icon={ArrowDownLeft}
          tone="slate"
        />
        <MetricCard
          label="Returns"
          value={investmentsLoading && !hasHoldings ? "…" : money.format(returns)}
          detail={`${returns >= 0 ? "+" : ""}${returnPct}% overall`}
          icon={ArrowUpRight}
          tone="rose"
        />
        <MetricCard
          label="Products available"
          value={productsLoading ? "…" : activeProductsCount}
          detail="From your WealthTrack catalogue"
          icon={Activity}
        />
      </div>

      {!hasHoldings && !investmentsLoading && (
        <div className="mt-5">
          <EmptyPortfolio onAdd={onAdd} authenticated={authenticated} />
        </div>
      )}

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
