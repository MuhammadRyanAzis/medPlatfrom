"use client";

import { useState } from "react";
import { useAuth } from "../../../lib/useAuth";
import { Activity } from "lucide-react";
import KonsultasiTab from "./components/KonsultasiTab";
import ObatTab from "./components/ObatTab";
import DokterHeader from "./components/DokterHeader";
import TabNavigation from "./components/TabNavigation";

export default function DokterDashboard() {
  const { user, isLoading: authLoading } = useAuth(["DOKTER", "ADMIN"]);
  const [activeTab, setActiveTab] = useState<"konsultasi" | "obat">("konsultasi");

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Activity className="w-6 h-6 text-white" style={{ animation: "spin 2s linear infinite" }} />
          </div>
          <p className="text-slate-500 font-medium text-sm">Menyiapkan ruang kerja Anda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        <DokterHeader user={user} />
        <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* ─── TAB CONTENT ─── */}
        <div
          key={activeTab}
          style={{ animation: "fadeInUp 0.35s ease forwards" }}
        >
          {activeTab === "konsultasi" && <KonsultasiTab user={user} />}
          {activeTab === "obat" && <ObatTab />}
        </div>

      </div>
    </div>
  );
}
