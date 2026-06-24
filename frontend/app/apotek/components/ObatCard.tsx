"use client";

import { Pill, Minus, Plus } from "lucide-react";

export default function ObatCard({ obat, qty, isOutOfStock, addToCart, removeFromCart, i }: any) {
  return (
    <div
      key={obat.id}
      className="bg-white rounded-2xl border border-slate-100 overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-900/10 hover:border-orange-200/50"
      style={{
        animation: `fadeInUp 0.45s ease forwards`,
        animationDelay: `${i * 0.06}s`,
        opacity: 0,
      }}
    >
      {/* Product Visual */}
      <div
        className="h-24 flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #fff7ed, #fef3c7)" }}
      >
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-md"
          style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}
        >
          <Pill className="w-7 h-7 text-white" />
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <span
            className="text-[10px] font-bold px-2 py-0.5 rounded-full"
            style={{
              background: "rgba(245,158,11,0.1)",
              color: "#d97706",
              border: "1px solid rgba(245,158,11,0.2)",
            }}
          >
            Obat Bebas
          </span>
          <span className="text-[10px] text-slate-400 font-medium">
            Stok: {obat.stok}
          </span>
        </div>

        <h4 className="font-bold text-slate-900 text-sm leading-snug mb-1.5">
          {obat.nama}
        </h4>
        <p className="text-orange-500 font-extrabold text-lg mb-4">
          Rp {obat.harga.toLocaleString("id-ID")}
        </p>

        {qty > 0 ? (
          <div
            className="flex items-center justify-between rounded-xl p-2"
            style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.15)" }}
          >
            <button
              onClick={() => removeFromCart(obat.id)}
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all active:scale-95 hover:bg-slate-100"
              style={{ border: "1px solid #e2e8f0", background: "white" }}
            >
              <Minus className="w-3.5 h-3.5 text-slate-600" />
            </button>
            <span className="font-extrabold text-orange-600">{qty}</span>
            <button
              onClick={() => addToCart(obat)}
              disabled={qty >= obat.stok}
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all active:scale-95 hover:bg-slate-100 disabled:opacity-40"
              style={{ border: "1px solid #e2e8f0", background: "white" }}
            >
              <Plus className="w-3.5 h-3.5 text-slate-600" />
            </button>
          </div>
        ) : (
          <button
            id={`add-to-cart-${obat.id}`}
            onClick={() => addToCart(obat)}
            disabled={isOutOfStock}
            className="w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 active:scale-[0.98]"
            style={{
              background: isOutOfStock
                ? "#f1f5f9"
                : "linear-gradient(135deg, #f59e0b, #f97316)",
              color: isOutOfStock ? "#94a3b8" : "white",
              boxShadow: isOutOfStock ? "none" : "0 4px 12px rgba(245,158,11,0.3)",
            }}
          >
            {isOutOfStock ? "Stok Habis" : "+ Tambah"}
          </button>
        )}
      </div>
    </div>
  );
}
