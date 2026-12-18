import { LockKeyhole } from "lucide-react";

/**
 * MetricCard — Summary KPI tile displayed at the top of the Overview tab.
 * Shows a lock icon in the footer detail when `locked` is true (awaiting API data).
 */
export default function MetricCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = "teal",
  valueClassName = "text-slateblue",
  locked = false,
}) {
  const toneClasses =
    tone === "emerald"
      ? "bg-emerald-50 text-emerald-600"
      : tone === "red"
        ? "bg-red-50 text-red-600"
        : tone === "rose"
          ? "bg-rose/10 text-rose"
          : tone === "slate"
            ? "bg-slateblue/10 text-slateblue"
            : "bg-teal/10 text-teal";

  return (
    <div className="animate-card-enter relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E8ECEB] bg-white p-5 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-slateblue/15 hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div className="text-[12px] font-medium text-slateblue/65">
          {label}
        </div>
        <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-transform duration-200 group-hover:rotate-3 ${toneClasses}`}>
          <Icon size={15} />
        </div>
      </div>

      <div className={`display mt-4 text-[26px] font-semibold tracking-[-.03em] tabular-nums ${valueClassName}`}>
        {value}
      </div>

      <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slateblue/50">
        {locked ? (
          <LockKeyhole size={11} />
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-teal" />
        )}
        {detail}
      </div>
    </div>
  );
}
