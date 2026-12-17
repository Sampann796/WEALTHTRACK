"use client";

import { Bell, Menu, Plus, Search } from "lucide-react";

/**
 * Header — Top workspace bar showing the current tab breadcrumb, personalized greeting,
 * mobile sidebar toggle, and the primary "Add investment" trigger.
 */
export default function Header({ current, user, onAdd, setMobileOpen }) {
  return (
    <header className="flex h-[72px] items-center justify-between border-b border-slateblue/10 bg-white/80 px-5 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <button
          className="text-slateblue lg:hidden"
          aria-label="Open navigation"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={20} />
        </button>

        <div>
          <div className="text-[9px] font-semibold uppercase tracking-[.18em] text-slateblue/45">
            Your workspace <span className="px-1">/</span>{" "}
            <span className="text-teal">{current}</span>
          </div>
          <div className="display mt-0.5 text-[18px] font-medium text-slateblue">
            Good day{user?.name ? `, ${user.name.split(" ")[0]}` : ""}{" "}
            <span className="text-rose">.</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        
        {/* <button
          className="hidden h-9 w-9 place-items-center rounded-full border border-slateblue/10 text-slateblue/55 transition hover:bg-paper sm:grid"
          aria-label="Search"
        >
          <Search size={15} />
        </button> */}
        {/* <button
          className="relative grid h-9 w-9 place-items-center rounded-full border border-slateblue/10 text-slateblue/55 transition hover:bg-paper"
          aria-label="Notifications"
        >
          <Bell size={15} />
          <span className="absolute right-[8px] top-[7px] h-1.5 w-1.5 rounded-full bg-rose ring-2 ring-white" />
        </button> */}

        <button
          onClick={onAdd}
          className="flex h-9 items-center gap-2 rounded-lg bg-deepteal px-3 text-[10px] font-semibold text-white shadow-sm transition hover:bg-slateblue"
        >
          <Plus size={14} />{" "}
          <span className="hidden sm:inline">Add investment</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>
    </header>
  );
}
