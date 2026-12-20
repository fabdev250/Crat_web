import React, { useMemo, useState } from "react";
import Reveal from "../common/Reveal";
import { SHOP_CATEGORIES, formatRwf } from "../../data/products";
import { useShop } from "../../store/useShop";
import { Search, ShoppingCart, X, Plus, Minus, ArrowUpRight } from "lucide-react";

function ProductCard({ p, onDetails }) {
  const { addToCart } = useShop();
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6500]/50 hover:shadow-xl hover:shadow-[#102A6B]/[0.08]">
      <div className="relative h-56 overflow-hidden bg-slate-50">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#102A6B]/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
          {p.category}
        </span>
        <span
          className={`absolute right-3 top-3 rounded-full border px-3 py-1.5 text-[11px] font-bold backdrop-blur ${
            p.stock > 10
              ? "border-green-200 bg-green-100/90 text-green-700"
              : "border-amber-200 bg-amber-100/90 text-amber-700"
          }`}
        >
          {p.stock > 100 ? "Available" : p.stock > 10 ? "In stock" : "Low stock"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <button
          type="button"
          onClick={() => onDetails(p)}
          className="block text-left"
          aria-label={`View details of ${p.name}`}
        >
          <h3 className="font-display font-bold tracking-[-0.01em] text-[#102A6B] transition-colors group-hover:text-[#FF6500] leading-snug">
            {p.name}
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-500 clamp-2">{p.description}</p>
        </button>

        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="font-display text-lg font-bold tracking-[-0.02em] text-[#102A6B]">
            {formatRwf(p.price)}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(p, 1);
            }}
            className="grid h-11 w-11 place-items-center rounded-full bg-[#FF6500] text-white shadow-lg shadow-[#FF6500]/30 transition hover:bg-[#d65400]"
            aria-label={`Add ${p.name} to cart`}
          >
            <ShoppingCart size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function ShopSection() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [details, setDetails] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart, products, productsError } = useShop();

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const okCat = cat === "All" || p.category === cat;
      const q = query.trim().toLowerCase();
      const okQ = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [products, query, cat]);

  return (
    <section id="shop" className="pt-12 sm:pt-16 scroll-mt-24">
      {/* Split editorial heading */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Shop the catalog</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#102A6B]">
            Everything your office &amp; classroom needs.
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-6 text-slate-500">
          Exercise books, printing paper, pens, files and supplies. Search,
          filter, add to cart — pay on pickup or delivery.
        </p>
      </div>

      {/* Search + filter */}
      <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search products</span>
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search paper, books, pens, files…"
            className="w-full rounded-full border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[#FF6500] focus:ring-4 focus:ring-[#FF6500]/10"
          />
        </label>
        <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter by category">
          {SHOP_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`whitespace-nowrap rounded-full border px-4 py-2.5 text-xs font-bold transition-colors ${
                cat === c
                  ? "border-[#102A6B] bg-[#102A6B] text-white shadow-md shadow-[#102A6B]/20"
                  : "border-slate-200 bg-white text-slate-600 hover:border-[#102A6B] hover:text-[#102A6B]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400" role="status">
        Showing {filtered.length} of {products.length} products
      </p>
      {productsError && (
        <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800" role="alert">
          The live shop catalog is temporarily unavailable. Please try again later.
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-[2rem] border border-dashed border-slate-300 py-14 text-center">
          <p className="font-display font-bold text-[#102A6B]">No products found</p>
          <p className="mt-1 text-sm text-slate-500">
            Try another word or category — or contact us, we may have it in store.
          </p>
          <a href="#contact" className="mt-4 inline-block text-sm font-bold text-[#FF6500] hover:text-[#d65400]">
            Ask in store →
          </a>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 60}>
              <ProductCard p={p} onDetails={(prod) => { setDetails(prod); setQty(1); }} />
            </Reveal>
          ))}
        </div>
      )}

      {/* Product details modal */}
      {details && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={details.name}
        >
          <div className="absolute inset-0 bg-[#0b1e4f]/90 backdrop-blur-sm" onClick={() => setDetails(null)} />
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setDetails(null)}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-slate-700 shadow-lg transition hover:text-[#FF6500]"
            >
              <X size={18} />
            </button>
            <img src={details.image} alt={details.name} className="aspect-[16/9] w-full object-cover" />
            <div className="p-6 sm:p-8">
              <p className="eyebrow">{details.category}</p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#102A6B]">
                {details.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{details.description}</p>
              <p className="mt-4 font-display text-2xl font-bold text-[#102A6B]">
                {formatRwf(details.price)}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-slate-200">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="grid h-11 w-11 place-items-center rounded-l-full hover:bg-slate-50"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="w-9 text-center text-sm font-bold" aria-live="polite">{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => Math.min(99, q + 1))}
                    className="grid h-11 w-11 place-items-center rounded-r-full hover:bg-slate-50"
                  >
                    <Plus size={15} />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => { addToCart(details, qty); setDetails(null); }}
                  className="btn-primary inline-flex min-w-40 flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white"
                >
                  <ShoppingCart size={16} /> Add {qty} to cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
