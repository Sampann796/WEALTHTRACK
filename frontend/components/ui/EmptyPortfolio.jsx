import { ArrowUpRight, Landmark, Plus } from "lucide-react";

/**
 * EmptyPortfolio — Onboarding CTA banner shown on Overview and Investments
 * when no holdings list is loaded yet, prompting the user to add an investment.
 */
export default function EmptyPortfolio({ onAdd, authenticated }) {
  return (
    <div className="grid-paper relative overflow-hidden rounded-2xl border border-slateblue/10 bg-white px-6 py-8 md:px-10 md:py-10">
      <div className="pointer-events-none absolute -right-8 -top-14 h-52 w-52 rounded-full bg-rose/10 blur-3xl" />

      <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-[450px]">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.18em] text-teal">
            {/* <span className="h-px w-5 bg-rose" /> */}
            Your next chapter
          </div>
          <h2 className="display mt-3 text-[26px] font-medium leading-tight tracking-[-.025em] text-slateblue md:text-[31px]">
            Your wealth story starts here.
          </h2>
          <p className="mt-2 max-w-[390px] text-[11px] leading-5 text-slateblue/55">
            Add your first investment to begin building a more complete picture
            of your financial life.
          </p>
          <button
            onClick={onAdd}
            disabled={!authenticated}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-deepteal px-4 py-2.5 text-[10px] font-semibold text-white transition hover:bg-slateblue disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus size={14} /> Add your first investment <ArrowUpRight size={13} />
          </button>
        </div>

        <div className="flex w-full items-center justify-center gap-3 md:w-auto md:pr-4">
          <div className="grid h-20 w-20 place-items-center rounded-full border border-teal/15 bg-white shadow-soft">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-teal/10 text-teal">
              <Landmark size={21} />
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-2 w-20 rounded-full bg-slateblue/10" />
            <div className="h-2 w-14 rounded-full bg-rose/40" />
            <div className="h-2 w-24 rounded-full bg-teal/20" />
          </div>
        </div>
      </div>
    </div>
  );
}
