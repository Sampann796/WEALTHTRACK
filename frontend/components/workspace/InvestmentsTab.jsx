import { CircleHelp, Plus } from "lucide-react";
import EmptyPortfolio from "../ui/EmptyPortfolio";

/**
 * InvestmentsTab — Portfolio tab providing the "Add investment" CTA and an API status notice
 * until a backend holdings read endpoint is available.
 */
export default function InvestmentsTab({ onAdd }) {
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

      <EmptyPortfolio onAdd={onAdd} authenticated />

      {/* <div className="mt-4 flex items-start gap-3 rounded-xl border border-rose/20 bg-white p-4">
        <div className="mt-0.5 text-rose">
          <CircleHelp size={15} />
        </div>
        <p className="text-[10px] leading-5 text-slateblue/60">
          The current backend can save investments but does not yet provide an
          endpoint to list them. Once a read endpoint is available, this page
          can show your saved holdings and history.
        </p>
      </div> */}
    </>
  );
}
