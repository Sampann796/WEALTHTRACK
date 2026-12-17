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
  locked = false,
}) {
  const toneClasses =
    tone === "rose"
      ? "bg-rose/10 text-rose"
      : tone === "slate"
        ? "bg-slateblue/10 text-slateblue"
        : "bg-teal/10 text-teal";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slateblue/[.08] bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between">
        <div className="text-[10px] font-semibold uppercase tracking-[.14em] text-slateblue/45">
          {label}
        </div>
        <div className={`grid h-8 w-8 place-items-center rounded-lg ${toneClasses}`}>
          <Icon size={15} />
        </div>
      </div>

      <div className="display mt-5 text-[24px] font-medium tracking-[-.03em] text-slateblue">
        {value}
      </div>

      <div className="mt-1 flex items-center gap-1.5 text-[9px] text-slateblue/45">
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
