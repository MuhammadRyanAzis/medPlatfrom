"use client";

import Link from "next/link";
import { CalendarDays, ShoppingBag, Stethoscope } from "lucide-react";

export default function QuickAccessCards() {
  const QUICK_LINKS = [
    {
      icon: Stethoscope,
      label: "Cari Dokter",
      desc: "Temukan & booking dokter spesialis",
      href: "/",
      color: "#0d9488",
      bg: "rgba(13, 148, 136, 0.08)",
    },
    {
      icon: CalendarDays,
      label: "Konsultasi Saya",
      desc: "Lihat semua riwayat booking",
      href: "#bookings",
      color: "#6366f1",
      bg: "rgba(99, 102, 241, 0.08)",
    },
    {
      icon: ShoppingBag,
      label: "Apotek Online",
      desc: "Beli obat bebas tanpa antri",
      href: "/apotek",
      color: "#f59e0b",
      bg: "rgba(245, 158, 11, 0.08)",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {QUICK_LINKS.map((item, i) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.label}
            href={item.href}
            className="block rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 card-premium group bg-white"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-all duration-200 group-hover:scale-110"
              style={{ background: item.bg }}
            >
              <Icon className="w-5 h-5" style={{ color: item.color }} />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">{item.label}</h3>
            <p className="text-slate-500 text-xs mt-1 leading-relaxed">{item.desc}</p>
          </Link>
        );
      })}
    </div>
  );
}
