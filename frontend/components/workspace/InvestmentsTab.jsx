"use client";

import { useMemo, useState } from "react";
import { Plus, RefreshCw } from "lucide-react";
import { money } from "../../lib/constants";
import EmptyPortfolio from "../ui/EmptyPortfolio";
/**
 * InvestmentsTab — Portfolio tab displaying the authenticated user's investments
 * with product filtering, date/amount sorting, and loading/error/empty states.
 */
export default function InvestmentsTab({
  investments = [],
  products = [],
  loading = false,
  error = "",
  onRetry,
  onAdd,
  onSelect,
}) {
  const [productFilter, setProductFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("investment_date_desc");

  const filteredInvestments = useMemo(() => {
    const filtered =
      productFilter === "ALL"
        ? investments
        : investments.filter(
            (inv) =>
              String(inv.investment_product?.id ?? inv.investmentProductId) ===
              productFilter
          );

    return [...filtered].sort((a, b) => {
      if (sortBy === "investment_date_asc") {
        return new Date(a.investment_date) - new Date(b.investment_date);
      }
      if (sortBy === "investment_date_desc") {
        return new Date(b.investment_date) - new Date(a.investment_date);
      }
      if (sortBy === "invested_amount_asc") {
        return Number(a.invested_amount || 0) - Number(b.invested_amount || 0);
      }
      if (sortBy === "invested_amount_desc") {
        return Number(b.invested_amount || 0) - Number(a.invested_amount || 0);
      }
      return 0;
    });
  }, [investments, productFilter, sortBy]);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[.17em] text-teal">
            Your Investments
          </div>
          <h1 className="display mt-1 text-[28px] font-medium text-slateblue">
            Investments
          </h1>
          <p className="mt-1 text-[11px] text-slateblue/50">
            Add an investment and keep your portfolio record up to date.
          </p>
        </div>

        <button
          onClick={onAdd}
          className="flex items-center gap-2 rounded-lg bg-deepteal px-3 py-2.5 text-[10px] font-semibold text-white transition hover:bg-deepteal/90"
        >
          <Plus size={14} />
          Add new investment
        </button>
      </div>

      {loading && investments.length === 0 ? (
        <div className="h-48 animate-pulse rounded-2xl border border-slateblue/[.08] bg-white p-5 shadow-soft" />
      ) : error && investments.length === 0 ? (
        <div className="rounded-2xl border border-rose/25 bg-white p-6 shadow-soft">
          <p className="text-[12px] font-semibold text-slateblue">
            Could not load your investments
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
      ) : investments.length === 0 ? (
        <EmptyPortfolio onAdd={onAdd} authenticated />
      ) : (
        <div className="rounded-2xl border border-slateblue/[.08] bg-white p-5 shadow-soft">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Filter by product"
                value={productFilter}
                onChange={(e) => setProductFilter(e.target.value)}
                className="rounded-lg border border-slateblue/15 bg-paper px-3 py-2 text-[11px] font-semibold text-slateblue outline-none focus:border-teal"
              >
                <option value="ALL">All products</option>
                {products.map((p) => (
                  <option key={p.id} value={String(p.id)}>
                    {p.name}
                  </option>
                ))}
              </select>

              <select
                aria-label="Sort investments"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border border-slateblue/15 bg-paper px-3 py-2 text-[11px] font-semibold text-slateblue outline-none focus:border-teal"
              >
                <option value="investment_date_desc">Date: Newest first</option>
                <option value="investment_date_asc">Date: Oldest first</option>
                <option value="invested_amount_desc">Amount: High to low</option>
                <option value="invested_amount_asc">Amount: Low to high</option>
              </select>
            </div>

            <div className="text-[10px] text-slateblue/50">
              Showing {filteredInvestments.length} of {investments.length}
            </div>
          </div>

          {filteredInvestments.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slateblue/15 bg-paper/50 p-8 text-center text-[11px] text-slateblue/55">
              No investments match the selected product filter.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[11px]">
                <thead>
                  <tr className="border-b border-slateblue/[.08] text-[9px] font-bold uppercase tracking-[.12em] text-slateblue/45">
                    <th className="pb-2.5 pr-3">Investment Name</th>
                    <th className="pb-2.5 pr-3">Product</th>
                    <th className="pb-2.5 pr-3 text-right">Invested</th>
                    <th className="pb-2.5 pr-3 text-right">Current Value</th>
                    <th className="pb-2.5 pr-3">Date</th>
                    <th className="pb-2.5 text-right">Profit / Loss</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slateblue/[.06]">
                  {filteredInvestments.map((inv) => {
                    const invested = Number(inv.invested_amount || 0);
                    const current = Number(inv.current_value || 0);
                    const pl = current - invested;
                    return (
                      <tr
                        key={inv.id}
                        onClick={() => onSelect?.(inv.id)}
                        className="cursor-pointer transition hover:bg-paper/60"
                      >
                        <td className="py-3 pr-3 font-semibold text-slateblue">
                          {inv.investment_name || "Investment"}
                        </td>
                        <td className="py-3 pr-3 text-slateblue/70">
                          {inv.investment_product?.name || "—"}
                        </td>
                        <td className="py-3 pr-3 text-right text-slateblue/75">
                          {money.format(invested)}
                        </td>
                        <td className="py-3 pr-3 text-right font-semibold text-slateblue">
                          {money.format(current)}
                        </td>
                        <td className="py-3 pr-3 text-slateblue/60">
                          {inv.investment_date
                            ? new Date(inv.investment_date).toLocaleDateString(
                                "en-IN"
                              )
                            : "—"}
                        </td>
                        <td
                          className={`py-3 text-right font-semibold ${
                            pl >= 0 ? "text-teal" : "text-rose"
                          }`}
                        >
                          {money.format(pl)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </>
  );
}
