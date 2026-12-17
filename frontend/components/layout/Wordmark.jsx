import { Activity } from "lucide-react";

/**
 * Wordmark — WealthTrack brand mark displayed at the top of the Sidebar.
 */
export default function Wordmark() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-rose text-white">
        <Activity size={18} strokeWidth={2.6} />
      </div>
      <div>
        <div className="display text-[19px] font-semibold leading-none tracking-[-.03em] text-white">
          WealthTrack
        </div>
        <div className="mt-1 text-[9px] font-semibold uppercase tracking-[.2em] text-white/45">
         Your Private wealth
        </div>
      </div>
    </div>
  );
}
