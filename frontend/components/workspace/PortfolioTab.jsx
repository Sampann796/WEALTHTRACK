"use client";

import { useMemo } from "react";
import { Plus } from "lucide-react";
import PortfolioSummaryCards from "../ui/PortfolioSummaryCards";
import ApiErrorState from "../ui/ApiErrorState";
import PortfolioBreakdownTable from "../portfolio/PortfolioBreakdownTable";

/**
 * PortfolioTab — Dedicated Portfolio page powered by GET /api/portfolio.
 * Displays 4 consolidated summary cards, product-wise breakdown table
 * with holdings count, and Grand Total footer row.
 */
export default function PortfolioTab({
  portfolio,
  loading = false,
  error = "",
  onRetry,
  onAdd,
}) {
  const summary = portfolio?.summary;
  const products = portfolio?.products || [];

  const activeProducts = useMemo(
    () => products.filter((item) => Number(item.holdings_count) > 0),
    [products]
  );

  const totalHoldings = useMemo(
    () =>
      activeProducts.reduce(
        (acc, item) => acc + Number(item.holdings_count || 0),
        0
      ),
    [activeProducts]
  );

  const hasHoldings = activeProducts.length > 0;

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

      {error && !portfolio ? (
        <ApiErrorState
          title="Could not load portfolio"
          message={error}
          onRetry={onRetry}
        />
      ) : (
        <>
          <PortfolioSummaryCards
            summary={summary}
            loading={loading}
            currentDetail={
              hasHoldings
                ? `${totalHoldings} active holding${
                    totalHoldings === 1 ? "" : "s"
                  }`
                : "No active holdings yet"
            }
          />

          <div className="mt-5">
            {loading && !portfolio ? (
              <div className="h-52 animate-pulse rounded-2xl border border-slateblue/[.08] bg-white p-5 shadow-soft" />
            ) : !hasHoldings ? (
              <div className="rounded-2xl border border-slateblue/[.08] bg-white p-8 text-center shadow-soft">
                <h2 className="display text-[18px] font-medium text-slateblue">
                  No investments yet. Start building your portfolio today.
                </h2>
                <p className="mt-1 text-[11px] text-slateblue/55">
                  Add an investment to track product-wise holdings, returns, and
                  overall wealth growth.
                </p>
                <button
                  onClick={onAdd}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-deepteal px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-deepteal/90"
                >
                  <Plus size={14} />
                  Add Investment
                </button>
              </div>
            ) : (
              <div className="rounded-2xl border border-slateblue/[.08] bg-white p-5 shadow-soft">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="display text-[16px] font-medium text-slateblue">
                      Product-wise Breakdown
                    </h2>
                    <p className="mt-0.5 text-[11px] text-slateblue/45">
                      Consolidated across {activeProducts.length} product
                      categor{activeProducts.length === 1 ? "y" : "ies"}
                    </p>
                  </div>
                </div>

                <PortfolioBreakdownTable
                  rows={activeProducts}
                  summary={summary}
                  showHoldings={true}
                />
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}
