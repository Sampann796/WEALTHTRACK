/**
 * Field — Reusable labeled text/number/date input used across auth and investment forms.
 */
export default function Field({ label, ...props }) {
  return (
    <div>
      <label
        className="mb-1.5 block text-[9px] font-bold uppercase tracking-[.12em] text-slateblue/55"
        htmlFor={props.name}
      >
        {label}
      </label>
      <input
        id={props.name}
        required
        {...props}
        className="h-10 w-full rounded-lg border border-slateblue/10 bg-paper/60 px-3 text-[11px] outline-none transition placeholder:text-slateblue/30 focus:border-teal/50 focus:bg-white"
      />
    </div>
  );
}
