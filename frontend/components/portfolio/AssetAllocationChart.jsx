"use client";

import { Activity } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ALLOCATION_COLORS, money } from "../../lib/constants";

function AllocationTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="rounded-xl border border-slateblue/15 bg-white px-3 py-2.5 text-[11px] shadow-lg">
      <div className="flex items-center gap-2 font-semibold text-slateblue">
        <span>{item.name}</span>
        <span className="rounded bg-paper px-1.5 py-0.5 text-[9px] font-bold text-slateblue/65">
          {item.code}
        </span>
      </div>
      <div className="mt-1 flex items-center justify-between gap-4 text-slateblue/75 tabular-nums">
        <span>Invested</span>
        <span className="font-semibold text-slateblue">
          {money.format(item.invested_amount)}
        </span>
      </div>
      <div className="mt-0.5 flex items-center justify-between gap-4 text-slateblue/75 tabular-nums">
        <span>Allocation</span>
        <span className="font-semibold text-teal">
          {Number(item.allocation_pct || 0).toFixed(2)}%
        </span>
      </div>
    </div>
  );
}

/**
 * AssetAllocationChart — Recharts Donut chart visualizing product-wise
 * capital allocation returned by GET /api/dashboard.
 */
export default function AssetAllocationChart({
  allocation = [],
  totalInvested = 0,
  loading = false,
}) {
  const chartItems = (allocation || [])
    .filter((item) => Number(item.invested_amount) > 0)
    .map((item) => ({
      ...item,
      invested_amount: Number(item.invested_amount),
      allocation_pct: Number(item.allocation_pct || 0),
    }));

  return (
    <div className="rounded-2xl border border-slateblue/[.08] bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="display text-[16px] font-medium text-slateblue">
            Asset Allocation
          </h3>
          <p className="mt-0.5 text-[11px] text-slateblue/45">
            Distribution of invested capital by product
          </p>
        </div>
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-teal/10 text-teal">
          <Activity size={15} />
        </div>
      </div>

      {loading && chartItems.length === 0 ? (
        <div className="mt-5 h-44 animate-pulse rounded-xl bg-paper" />
      ) : chartItems.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slateblue/15 bg-paper/50 p-6 text-center text-[11px] text-slateblue/50">
          No allocation data yet. Add an investment to see how your capital is distributed.
        </div>
      ) : (
        <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row">
          <div className="relative h-48 w-48 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartItems}
                  dataKey="invested_amount"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={82}
                  paddingAngle={2}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                >
                  {chartItems.map((entry, idx) => (
                    <Cell
                      key={entry.product_id ?? entry.code ?? idx}
                      fill={ALLOCATION_COLORS[idx % ALLOCATION_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip content={<AllocationTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-medium text-slateblue/50">
                Invested
              </span>
              <span className="mt-0.5 max-w-[100px] truncate text-[12px] font-semibold text-slateblue tabular-nums">
                {money.format(totalInvested)}
              </span>
            </div>
          </div>

          <div className="w-full space-y-2.5">
            {chartItems.map((item, idx) => (
              <div
                key={item.product_id ?? item.code ?? idx}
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
                    {item.name}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-3 text-right tabular-nums">
                  <span className="text-slateblue/65">
                    {money.format(item.invested_amount)}
                  </span>
                  <span className="w-14 font-semibold text-slateblue">
                    {item.allocation_pct.toFixed(2)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
