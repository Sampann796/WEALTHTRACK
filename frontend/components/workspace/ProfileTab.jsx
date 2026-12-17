import { ShieldCheck } from "lucide-react";

/**
 * ProfileTab — Account identity view allowing the user to verify/refresh their profile
 * via the authenticated `GET /profile` endpoint.
 */
export default function ProfileTab({
  profileName,
  userEmail,
  profileMessage,
  onRefreshProfile,
}) {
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

      <div className="max-w-[560px] rounded-2xl border border-slateblue/[.08] bg-white p-6 shadow-soft">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-teal/10 text-[15px] font-bold text-teal">
          {profileName?.[0]?.toUpperCase() || "W"}
        </div>
        <div className="mt-4 text-[9px] font-bold uppercase tracking-[.15em] text-slateblue/45">
          Account holder
        </div>
        <div className="display mt-1 text-[22px] font-medium text-slateblue">
          {profileName || "Loading profile…"}
        </div>
        <div className="mt-1 text-[11px] text-slateblue/55">{userEmail}</div>

        {/* <div className="mt-5 flex items-center gap-2 rounded-lg bg-teal/5 px-3 py-2.5 text-[9px] text-teal">
          <ShieldCheck size={14} />
          Authenticated with a secure session token
        </div> */}

        <button
          onClick={onRefreshProfile}
          className="mt-5 rounded-lg border border-slateblue/10 px-4 py-2 text-[10px] font-semibold text-slateblue hover:bg-paper"
        >
          Refresh profile
        </button>

        {profileMessage && (
          <p className="mt-3 text-[10px] text-teal">{profileMessage}</p>
        )}
      </div>
    </>
  );
}
