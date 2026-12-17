"use client";

import { LogOut, ShieldCheck, Sparkles, X } from "lucide-react";
import { NAV_ITEMS } from "../../lib/constants";
import Wordmark from "./Wordmark";

/**
 * Sidebar — Persistent desktop navigation rail and slide-over mobile drawer.
 * Handles switching the active workspace tab, showing the signed-in user card, and signing out.
 */
export default function Sidebar({
  current,
  setCurrent,
  user,
  onSignOut,
  mobileOpen,
  setMobileOpen,
}) {
  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-deepteal/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[252px] flex-col bg-deepteal px-5 py-6 text-white transition-transform lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Wordmark />
          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-11 px-3 text-[9px] font-bold uppercase tracking-[.2em] text-white/35">
          Workspace
        </div>

        <nav className="mt-3 space-y-1">
          {NAV_ITEMS.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => {
                setCurrent(label);
                setMobileOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[12px] font-semibold transition ${
                current === label
                  ? "bg-white/10 text-white shadow-inner"
                  : "text-white/55 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={17} strokeWidth={1.8} />
              {label}
              {label === "Investments" && (
                <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[9px] text-white/60">
                  Track
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-9 px-3 text-[9px] font-bold uppercase tracking-[.2em] text-white/35">
          Your account
        </div>

        <button
          type="button"
          onClick={() => {
            setCurrent("Profile");
            setMobileOpen(false);
          }}
          className={`mt-3 w-full rounded-xl border p-3 text-left transition ${
            current === "Profile"
              ? "border-white/25 bg-white/10 shadow-inner"
              : "border-white/10 bg-white/[.04] hover:border-white/20 hover:bg-white/[.08]"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-teal text-[11px] font-bold">
              {user?.name
                ?.split(" ")
                .filter(Boolean)
                .slice(0, 2)
                .map((part) => part[0].toUpperCase())
                .join("") || "W"}
            </div>
            <div className="min-w-0">
              <div className="truncate text-[11px] font-semibold">
                {user?.name || "Welcome"}
              </div>
              <div className="truncate text-[9px] text-white/45">
                {user?.email || "Your personal space"}
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3 text-[9px] text-white/45">
            <ShieldCheck size={13} className="text-rose" /> Secure, private
            workspace
          </div>
        </button>

        <div className="mt-auto">
          {/* <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slateblue to-deepteal p-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-rose">
              <Sparkles size={16} />
            </div>
            <div className="mt-3 text-[11px] font-semibold">
              A clearer view of wealth.
            </div>
            <p className="mt-1 text-[9px] leading-4 text-white/55">
              Your investments, thoughtfully gathered in one place.
            </p>
          </div> */}

          <button
            onClick={onSignOut}
            className="mt-4 flex w-full items-center gap-3 px-3 py-3 text-[11px] font-semibold text-white/45 transition hover:text-white"
          >
            <LogOut size={16} />
            Sign out
          </button>

          {/* <div className="px-3 text-[9px] text-white/25">
            WEALTHTRACK
          </div> */}
        </div>
      </aside>
    </>
  );
}
