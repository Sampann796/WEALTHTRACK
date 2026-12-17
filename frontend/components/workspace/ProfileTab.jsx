import { CalendarClock, Mail, Phone, RefreshCw, ShieldCheck, User } from "lucide-react";

function getInitials(name) {
  if (!name) return "W";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function formatCreatedAt(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

/**
 * ProfileTab — Account identity view displaying the authenticated user's
 * profile details from the `GET /profile` endpoint.
 */
export default function ProfileTab({
  profile,
  loading,
  error,
  profileMessage,
  onRefreshProfile,
}) {
  const details = [
    { label: "Full Name", value: profile?.name, icon: User },
    { label: "Mobile Number", value: profile?.mobile, icon: Phone },
    { label: "Email Address", value: profile?.email, icon: Mail },
    {
      label: "Account Created At",
      value: formatCreatedAt(profile?.createdAt),
      icon: CalendarClock,
    },
    {
      label: "Account Last Updated At",
      value: formatCreatedAt(profile?.UpdatedAt),
      icon: CalendarClock,
    },
  ];

  return (
    <>
      <div className="mb-6">
        <div className="text-[11px] font-bold uppercase tracking-[.17em] text-teal">
          Account
        </div>
        <h1 className="display mt-1 text-[28px] font-medium text-slateblue">
          Your profile
        </h1>
        <p className="mt-1 text-[11px] text-slateblue/50">
          Your account identity from the secure profile endpoint.
        </p>
      </div>

      {loading && !profile ? (
        <div className="max-w-[680px] rounded-2xl border border-slateblue/[.08] bg-white p-6 shadow-soft">
          <div className="h-12 w-12 animate-pulse rounded-full bg-slateblue/10" />
          <div className="mt-4 h-5 w-44 animate-pulse rounded bg-slateblue/10" />
          <div className="mt-2 h-3 w-56 animate-pulse rounded bg-slateblue/10" />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-16 animate-pulse rounded-xl bg-paper"
              />
            ))}
          </div>
        </div>
      ) : error && !profile ? (
        <div className="max-w-[680px] rounded-2xl border border-rose/25 bg-white p-6 shadow-soft">
          <p className="text-[12px] font-semibold text-slateblue">
            Could not load your profile
          </p>
          <p className="mt-1 text-[11px] text-slateblue/60">{error}</p>
          <button
            onClick={onRefreshProfile}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slateblue/10 px-4 py-2 text-[10px] font-semibold text-slateblue hover:bg-paper"
          >
            <RefreshCw size={13} />
            Try again
          </button>
        </div>
      ) : !profile ? (
        <div className="max-w-[680px] rounded-2xl border border-slateblue/[.08] bg-white p-6 shadow-soft">
          <p className="text-[12px] font-semibold text-slateblue">
            No profile information available
          </p>
          <p className="mt-1 text-[11px] text-slateblue/55">
            Refresh to fetch your account details.
          </p>
          <button
            onClick={onRefreshProfile}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slateblue/10 px-4 py-2 text-[10px] font-semibold text-slateblue hover:bg-paper"
          >
            <RefreshCw size={13} />
            Load profile
          </button>
        </div>
      ) : (
        <div className="max-w-[680px] rounded-2xl border border-slateblue/[.08] bg-white p-6 shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slateblue/[.08] pb-5">
            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-teal/10 text-[17px] font-bold text-teal">
                {getInitials(profile.name)}
              </div>
              <div>
                <div className="text-[9px] font-bold uppercase tracking-[.15em] text-slateblue/45">
                  Account holder
                </div>
                <div className="display mt-0.5 text-[22px] font-medium text-slateblue">
                  {profile.name || "—"}
                </div>
                <div className="text-[11px] text-slateblue/55">
                  {profile.email || "—"}
                </div>
              </div>
            </div>

            <button
              onClick={onRefreshProfile}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg border border-slateblue/10 px-4 py-2 text-[10px] font-semibold text-slateblue transition hover:bg-paper disabled:opacity-50"
            >
              <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
              {loading ? "Refreshing…" : "Refresh profile"}
            </button>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {details.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-xl border border-slateblue/[.06] bg-paper/60 p-4"
              >
                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[.14em] text-slateblue/45">
                  <Icon size={13} className="text-teal" />
                  {label}
                </div>
                <div className="mt-1.5 break-words text-[13px] font-semibold text-slateblue">
                  {value || "—"}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-lg bg-teal/5 px-3 py-2.5 text-[10px] text-teal">
            <ShieldCheck size={14} />
            Authenticated with a secure session token
          </div>

          {error && (
            <p className="mt-3 text-[10px] text-rose">{error}</p>
          )}
          {profileMessage && !error && (
            <p className="mt-3 text-[10px] text-teal">{profileMessage}</p>
          )}
        </div>
      )}
    </>
  );
}
