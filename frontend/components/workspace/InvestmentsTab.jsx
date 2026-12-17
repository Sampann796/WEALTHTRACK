import { Plus, RefreshCw } from "lucide-react";
import { money } from "../../lib/constants";
import EmptyPortfolio from "../ui/EmptyPortfolio";

/**
 * InvestmentsTab — Portfolio tab displaying the authenticated user's investments
 * fetched from `GET /investments`, with loading, error, and empty states.
 */
export default function InvestmentsTab({
  investments = [],
  loading = false,
  error = "",
  onRetry,
  onAdd,
}) {
  return (
    <>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[.17em] text-teal">
            Your portfolio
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
          className="flex items-center gap-2 rounded-lg bg-deepteal px-3 py-2.5 text-[10px] font-semibold text-white"
        >
          <Plus size={14} />
          Add investment
        </button>
      </div>

      {loading && investments.length === 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-36 animate-pulse rounded-2xl border border-slateblue/[.08] bg-white p-5 shadow-soft"
            />
          ))}
        </div>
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
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {investments.map((inv) => (
            <div
              key={inv.id}
              className="rounded-2xl border border-slateblue/[.08] bg-white p-5 shadow-soft"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-semibold text-slateblue">
                    {inv.investment_name || "Investment"}
                  </div>
                  <div className="mt-0.5 text-[10px] text-slateblue/50">
                    {inv.investment_date
                      ? new Date(inv.investment_date).toLocaleDateString("en-IN")
                      : "—"}
                  </div>
                </div>
                {inv.status && (
                  <span className="rounded-full bg-teal/10 px-2.5 py-0.5 text-[9px] font-semibold capitalize text-teal">
                    {inv.status}
                  </span>
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slateblue/[.06] pt-4">
                <div>
                  <div className="text-[9px] font-bold uppercase tracking-[.12em] text-slateblue/45">
                    Invested
                  </div>
                  <div className="mt-0.5 text-[14px] font-semibold text-slateblue">
                    {money.format(Number(inv.invested_amount || 0))}
                  </div>
                </div>
                <div>
                  <div className="text-[9px] font-bold uppercase tracking-[.12em] text-slateblue/45">
                    Current Value
                  </div>
                  <div className="mt-0.5 text-[14px] font-semibold text-teal">
                    {money.format(Number(inv.current_value || 0))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
