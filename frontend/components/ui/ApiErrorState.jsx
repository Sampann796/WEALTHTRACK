import { AlertCircle, RefreshCw } from "lucide-react";

/**
 * ApiErrorState — Reusable error card with retry action for API-backed sections.
 */
export default function ApiErrorState({
  title = "Something went wrong",
  message,
  onRetry,
}) {
  return (
    <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-soft">
      <div className="flex items-start gap-3">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-red-50 text-red-600">
          <AlertCircle size={18} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold text-slateblue">{title}</p>
          <p className="mt-1 text-[11px] text-slateblue/65">
            {message || "Unable to fetch data from the server."}
          </p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slateblue/15 bg-paper px-3.5 py-2 text-[11px] font-semibold text-slateblue transition hover:bg-slateblue/5"
            >
              <RefreshCw size={13} />
              Try again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
