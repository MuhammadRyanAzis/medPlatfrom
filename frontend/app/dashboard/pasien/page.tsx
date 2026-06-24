"use client";
 
import { useAuth } from "../../../lib/useAuth";
import ProfilForm from "./components/ProfilForm";
import PasienBookingList from "./components/PasienBookingList";
import DashboardHeader from "./components/DashboardHeader";
import QuickAccessCards from "./components/QuickAccessCards";
import { Activity } from "lucide-react";
 
export default function PasienDashboard() {
  const { user, isLoading: authLoading } = useAuth(["PASIEN"]);
 
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/30">
            <Activity className="w-6 h-6 text-white animate-pulse" />
          </div>
          <p className="text-slate-500 font-medium text-sm">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        <DashboardHeader user={user} />
        <QuickAccessCards />

        {/* ─── PROFIL FORM ─── */}
        <div
          id="profil"
          className="rounded-2xl p-6 sm:p-8 card-premium"
        >
          <h2 className="text-lg font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100 flex items-center gap-2">
            <span className="text-xl">👤</span>
            Data Profil Saya
          </h2>
          <ProfilForm user={user} />
        </div>

        {/* ─── BOOKING LIST ─── */}
        <div id="bookings" className="rounded-2xl p-6 sm:p-8 card-premium">
          <h2 className="text-lg font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100 flex items-center gap-2">
            <span className="text-xl">📅</span>
            Riwayat Konsultasi
          </h2>
          <PasienBookingList user={user} />
        </div>

      </div>
    </div>
  );
}
