import React, { useState } from "react";
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag } from "lucide-react";
import { useShop } from "../../store/useShop";
import { formatRwf } from "../../data/products";
import { COMPANY } from "../../data/site";
import { submitWebsiteData } from "../../lib/api";

export default function CartDrawer({ onBrowseShop }) {
  const { cart, cartOpen, setCartOpen, updateQty, removeItem, clearCart, total } = useShop();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [emailWarning, setEmailWarning] = useState("");

  if (!cartOpen) return null;

  const orderText = encodeURIComponent(
    `Hello CRAT Shop! I would like to order:\n${cart.map((i) => `• ${i.name} x${i.qty} = ${formatRwf(i.price * i.qty)}`).join("\n")}\nTotal: ${formatRwf(total)}\nName: ${name}\nPhone: ${phone}\nNote: ${note}`
  );

  const placeOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const result = await submitWebsiteData("order", { name, phone, note, items: cart });
      setEmailWarning(result.warning || "");
      setDone(true);
      clearCart();
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const close = () => {
    setCartOpen(false);
    setDone(false);
  };

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 bg-[#0b1e4f]/70 backdrop-blur-sm" onClick={close} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold tracking-[-0.01em] text-[#102A6B]">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-50 text-[#FF6500]">
              <ShoppingBag size={17} />
            </span>
            Your cart
            {cart.length > 0 && (
              <span className="text-sm font-medium text-slate-400">({cart.length} items)</span>
            )}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close cart"
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 hover:border-[#FF6500] hover:text-[#FF6500] transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {done ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-green-100 text-2xl font-bold text-green-700">✓</span>
            <h3 className="mt-4 font-display text-xl font-bold text-[#102A6B]">Order received!</h3>
            <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600">
              Thank you{name ? `, ${name}` : ""}. We received your order and will contact you
              shortly to confirm pickup or delivery.
            </p>
            {emailWarning && <p className="mt-3 max-w-xs text-sm font-medium text-amber-700">{emailWarning}</p>}
            <a
              href={COMPANY.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-600 hover:bg-green-700 px-6 py-3.5 text-sm font-bold text-white transition-colors"
            >
              <MessageCircle size={16} /> Confirm on WhatsApp
            </a>
            <button type="button" onClick={close} className="mt-3 text-sm font-bold text-slate-600 hover:text-[#102A6B]">
              Continue shopping
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-slate-50 border border-slate-200 text-slate-300">
              <ShoppingBag size={26} />
            </span>
            <p className="mt-4 font-display font-bold text-[#102A6B]">Your cart is empty</p>
            <p className="mt-1 text-sm text-slate-500">Browse CRAT Shop and add stationery to your cart.</p>
            <button
              type="button"
              onClick={() => { close(); if (onBrowseShop) onBrowseShop(); }}
              className="btn-navy mt-6 rounded-full px-6 py-3.5 text-sm font-bold text-white"
            >
              Browse products
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto p-5">
              {cart.map((i) => (
                <li key={i.id} className="flex gap-3 rounded-[1.25rem] border border-slate-200/80 p-3">
                  <img src={i.image} alt="" className="h-16 w-16 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#102A6B]">{i.name}</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-500">{formatRwf(i.price)}</p>
                    <div className="mt-2 inline-flex items-center rounded-full border border-slate-200">
                      <button
                        type="button"
                        aria-label={`Decrease ${i.name}`}
                        onClick={() => updateQty(i.id, i.qty - 1)}
                        className="grid h-8 w-8 place-items-center rounded-l-full hover:bg-slate-50"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-8 text-center text-sm font-bold">{i.qty}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${i.name}`}
                        onClick={() => updateQty(i.id, i.qty + 1)}
                        className="grid h-8 w-8 place-items-center rounded-r-full hover:bg-slate-50"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${i.name}`}
                    onClick={() => removeItem(i.id)}
                    className="self-start p-2 text-slate-400 transition-colors hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>

            <form onSubmit={placeOrder} className="space-y-3 border-t border-slate-100 p-5">
              <div className="flex items-center justify-between font-display text-lg font-bold">
                <span className="text-[#102A6B]">Total</span>
                <span className="text-[#FF6500]">{formatRwf(total)}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">Your name *</span>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#FF6500] focus:bg-white focus:ring-4 focus:ring-[#FF6500]/10"
                  />
                </label>
                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">Phone *</span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="07…"
                    className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#FF6500] focus:bg-white focus:ring-4 focus:ring-[#FF6500]/10"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">Note (optional)</span>
                <input
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Pickup time, delivery area…"
                  className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#FF6500] focus:bg-white focus:ring-4 focus:ring-[#FF6500]/10"
                />
              </label>
              {submitError && <p className="text-sm font-medium text-red-600" role="alert">{submitError}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full rounded-full py-3.5 text-sm font-bold text-white disabled:cursor-wait disabled:opacity-60"
              >
                {submitting ? "Sending order…" : "Place order (pay on pickup / delivery)"}
              </button>
              <a
                href={`https://wa.me/250785599926?text=${orderText}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-green-600 py-3 text-sm font-bold text-green-700 transition hover:bg-green-50"
              >
                <MessageCircle size={15} /> Order via WhatsApp
              </a>
              <p className="text-center text-[11px] text-slate-400">
                No online payment — you confirm and pay on pickup or delivery.
              </p>
            </form>
          </>
        )}
      </aside>
    </div>
  );
}
