"use client";

import { Users, Stethoscope, ShieldCheck } from "lucide-react";

export default function DokterHeader({ user }: any) {
  const initials = user?.nama
    ?.split(" ")
    .slice(0, 2)
    .map((w: string) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className="rounded-3xl p-7 sm:p-10 overflow-hidden relative"
      style={{
        background: "linear-gradient(135deg, #6366f1 0%, #0891b2 60%, #0d9488 100%)",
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
        className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, white 0%, transparent 70%)" }}
      />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-2xl font-black text-white shadow-xl shrink-0">
            {initials}
          </div>
          <div>
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-2"
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.25)",
                color: "rgba(255,255,255,0.9)",
              }}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Akses Dokter Terverifikasi
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              dr. {user?.nama}
            </h1>
            <p className="text-white/60 text-sm mt-0.5">
              Dashboard Praktik Dokter
            </p>
          </div>
        </div>

        {/* Stats mini */}
        <div
          className="rounded-2xl px-5 py-4 flex gap-5 shrink-0"
          style={{
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            backdropFilter: "blur(10px)",
          }}
        >
          {[
            { icon: Users, label: "Pasien", val: "Aktif" },
            { icon: Stethoscope, label: "Praktik", val: "Online" },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="text-center">
                <Icon className="w-5 h-5 text-white/70 mx-auto mb-1" />
                <div className="text-white font-bold text-sm">{s.val}</div>
                <div className="text-white/50 text-xs">{s.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
