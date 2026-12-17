"use client";

import { useState } from "react";
import { ArrowUpRight, LoaderCircle, X } from "lucide-react";
import { api } from "../../lib/api";
import Field from "../ui/Field";

/**
 * InvestmentModal — Dialog form for recording a new investment via `POST /investments`.
 * Validates amounts and dates before submitting, then triggers `notify` and `onCreated`.
 */
export default function InvestmentModal({
  products,
  token,
  onClose,
  onCreated,
  notify,
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    product_id: "",
    investment_name: "",
    invested_amount: "",
    current_value: "",
    investment_date: new Date(
      Date.now() - new Date().getTimezoneOffset() * 60000
    )
      .toISOString()
      .slice(0, 10),
    maturity_date: "",
    notes: "",
  });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (!form.product_id) {
      return setError("Choose an investment product.");
    }
    if (Number(form.invested_amount) < 0 || Number(form.current_value) < 0) {
      return setError("Amounts must be zero or more.");
    }
    if (form.maturity_date <= form.investment_date) {
      return setError("Maturity date must be after the investment date.");
    }

    setBusy(true);
    try {
      await api("/investments", {
        token,
        method: "POST",
        body: JSON.stringify({
          ...form,
          product_id: Number(form.product_id),
          invested_amount: Number(form.invested_amount),
          current_value: Number(form.current_value),
          details: {},
        }),
      });
      onCreated();
      notify("Investment added successfully.");
      onClose();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-deepteal/55 p-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-title"
        className="thin-scroll max-h-[90vh] w-full max-w-[520px] overflow-y-auto rounded-2xl border border-white/30 bg-white p-6 shadow-2xl md:p-8"
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[9px] font-bold uppercase tracking-[.16em] text-teal">
              Portfolio entry
            </div>
            <h2
              id="add-title"
              className="display mt-1 text-[25px] font-medium text-slateblue"
            >
              Add an investment
            </h2>
            <p className="mt-1 text-[10px] text-slateblue/50">
              Record an investment to your account.
            </p>
          </div>
          <button
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-full bg-paper text-slateblue/50 hover:text-slateblue"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-[9px] font-bold uppercase tracking-[.12em] text-slateblue/55">
              Investment product
            </label>
            <select
              required
              name="product_id"
              value={form.product_id}
              onChange={update}
              className="h-10 w-full rounded-lg border border-slateblue/10 bg-white px-3 text-[11px] outline-none focus:border-teal/50"
            >
              <option value="">Choose a product</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            {products.length === 0 && (
              <p className="mt-1 text-[9px] text-burgundy">
                Products could not be loaded. Close and retry once the API is
                available.
              </p>
            )}
          </div>

          <Field
            label="Investment name"
            name="investment_name"
            value={form.investment_name}
            onChange={update}
            placeholder="e.g. Index fund"
          />
          <Field
            label="Invested amount (₹)"
            name="invested_amount"
            type="number"
            min="0"
            step="0.01"
            value={form.invested_amount}
            onChange={update}
            placeholder="0.00"
          />
          <Field
            label="Current value (₹)"
            name="current_value"
            type="number"
            min="0"
            step="0.01"
            value={form.current_value}
            onChange={update}
            placeholder="0.00"
          />
          <Field
            label="Investment date"
            name="investment_date"
            type="date"
            value={form.investment_date}
            onChange={update}
          />
          <Field
            label="Maturity date"
            name="maturity_date"
            type="date"
            value={form.maturity_date}
            onChange={update}
          />

          <div>
            <label className="mb-1.5 block text-[9px] font-bold uppercase tracking-[.12em] text-slateblue/55">
              Notes{" "}
              <span className="font-normal normal-case tracking-normal">
                (optional)
              </span>
            </label>
            <input
              name="notes"
              maxLength={500}
              value={form.notes}
              onChange={update}
              placeholder="Add a note"
              className="h-10 w-full rounded-lg border border-slateblue/10 bg-white px-3 text-[11px] outline-none focus:border-teal/50"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg bg-rose/10 px-3 py-2 text-[10px] text-burgundy sm:col-span-2"
            >
              {error}
            </div>
          )}

          <div className="mt-1 flex justify-end gap-2 sm:col-span-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slateblue/10 px-4 py-2 text-[10px] font-semibold text-slateblue/60 hover:bg-paper"
            >
              Cancel
            </button>
            <button
              disabled={busy || !products.length}
              className="flex items-center gap-2 rounded-lg bg-deepteal px-4 py-2 text-[10px] font-semibold text-white hover:bg-slateblue disabled:opacity-50"
            >
              {busy && <LoaderCircle size={13} className="animate-spin" />}
              Save investment <ArrowUpRight size={13} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
