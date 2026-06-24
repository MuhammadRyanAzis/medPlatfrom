"use client";

import { ArrowLeft, Stethoscope, Wifi, FileText } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ChatHeader({ user, bookingId, setShowResepModal }: any) {
  const router = useRouter();

  return (
    <div className="bg-gradient-to-r from-teal-600 to-emerald-600 px-6 py-4 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.push(user?.role === 'DOKTER' ? "/dashboard/dokter" : "/dashboard/pasien")}
          className="p-2 bg-white/20 hover:bg-white/30 rounded-xl text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-white text-base leading-tight">Ruang Konsultasi</h2>
            <p className="text-teal-100 text-xs flex items-center gap-1">
              <Wifi className="w-3 h-3" /> Online · Sesi #{bookingId}
            </p>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {user?.role === 'DOKTER' && (
          <button
            onClick={() => setShowResepModal(true)}
            className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white text-sm font-medium px-3 py-2 rounded-xl transition-all border border-white/20"
          >
            <FileText className="w-4 h-4" />
            Resep Digital
          </button>
        )}
      </div>
    </div>
  );
}
