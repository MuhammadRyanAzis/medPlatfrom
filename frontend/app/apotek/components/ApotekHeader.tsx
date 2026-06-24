"use client";

import { ShoppingCart, Tag } from "lucide-react";

export default function ApotekHeader({ getCartCount, getCartTotal, setShowCheckoutModal }: any) {
  return (
    <div
      className="rounded-3xl p-8 sm:p-10 overflow-hidden relative"
      style={{
        background: "linear-gradient(135deg, #f59e0b 0%, #f97316 60%, #ef4444 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        className="absolute -top-16 -right-16 w-56 h-56 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, white 0%, transparent 70%)" }}
      />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-3"
            style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)", color: "white" }}
          >
            <Tag className="w-3.5 h-3.5" />
            Obat Bebas — Tanpa Resep
          </div>
          <h1 className="text-3xl font-extrabold text-white">Apotek Online</h1>
          <p className="text-white/70 mt-1.5 text-sm max-w-md">
            Beli obat bebas & vitamin langsung tanpa resep dokter. Pengiriman cepat, harga terjangkau.
          </p>
        </div>

        {/* Cart Summary */}
        {getCartCount() > 0 && (
          <button
            id="checkout-btn"
            onClick={() => setShowCheckoutModal(true)}
            className="flex items-center gap-3 rounded-2xl px-6 py-4 transition-all duration-200 hover:scale-105 shrink-0"
            style={{
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.3)",
              backdropFilter: "blur(10px)",
            }}
          >
            <div className="relative">
              <ShoppingCart className="w-6 h-6 text-white" />
              <span
                className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center text-[10px] font-black rounded-full"
                style={{ background: "white", color: "#f59e0b" }}
              >
                {getCartCount()}
              </span>
            </div>
            <div className="text-left">
              <div className="text-white font-bold text-sm">Keranjang</div>
              <div className="text-white/80 text-xs font-semibold">
                Rp {getCartTotal().toLocaleString("id-ID")}
              </div>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
