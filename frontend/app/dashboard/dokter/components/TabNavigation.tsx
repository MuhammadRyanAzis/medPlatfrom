"use client";

import { Users, Pill } from "lucide-react";

export default function TabNavigation({ activeTab, setActiveTab }: any) {
  return (
    <div
      className="flex gap-1 p-1.5 rounded-2xl w-fit"
      style={{
        background: "white",
        border: "1px solid #e2e8f0",
        boxShadow: "0 2px 8px rgba(15,23,42,0.05)",
      }}
    >
      {[
        { key: "konsultasi", label: "Daftar Pasien", icon: Users, color: "#0d9488", shadow: "rgba(13,148,136,0.25)" },
        { key: "obat", label: "Apotek & Obat", icon: Pill, color: "#6366f1", shadow: "rgba(99,102,241,0.25)" },
      ].map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            id={`tab-${tab.key}`}
            onClick={() => setActiveTab(tab.key as any)}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300"
            style={{
              background: isActive ? tab.color : "transparent",
              color: isActive ? "white" : "#64748b",
              boxShadow: isActive ? `0 4px 15px ${tab.shadow}` : "none",
            }}
          >
            <Icon className="w-4 h-4" />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
