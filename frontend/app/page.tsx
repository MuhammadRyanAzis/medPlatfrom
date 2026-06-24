"use client";

import { useEffect, useState } from "react";
import { api } from "../lib/api";
import {
  Search,
  Calendar,
  Clock,
  UserRound,
  Stethoscope,
  Shield,
  Star,
  ChevronRight,
  HeartPulse,
  Sparkles,
} from "lucide-react";

const SPECIALIZATIONS = [
  "Umum", "Anak", "Gigi", "Jantung", "Penyakit Dalam",
  "Kulit", "Saraf", "Mata", "THT", "Ortopedi",
];

const STATS = [
  { value: "50+", label: "Dokter Spesialis" },
  { value: "10K+", label: "Pasien Terlayani" },
  { value: "4.9★", label: "Rating Aplikasi" },
  { value: "24/7", label: "Layanan Tersedia" },
];

export default function Home() {
  const [dokters, setDokters] = useState<any[]>([]);
  const [spesialisasi, setSpesialisasi] = useState("");
  const [hari, setHari] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchDokters = async (sp = spesialisasi, h = hari) => {
    setLoading(true);
    setHasSearched(true);
    try {
      const params = new URLSearchParams();
      if (sp) params.append("spesialisasi", sp);
      if (h) params.append("hari", h);
      const queryString = params.toString();
      const url = `/master/dokters${queryString ? `?${queryString}` : ""}`;
      const res = await api.get(url);
      setDokters(res.data);
    } catch (error) {
      console.error("Gagal mengambil data dokter:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDokters("", "");
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchDokters();
  };

  const handleSpecClick = (spec: string) => {
    setSpesialisasi(spec);
    fetchDokters(spec, hari);
  };

  return (
    <div className="min-h-screen">
      {/* ===========================
          HERO SECTION
      =========================== */}
      <section
        className="relative overflow-hidden py-20 sm:py-28"
        style={{
          background:
            "linear-gradient(135deg, #0d9488 0%, #0891b2 45%, #6366f1 100%)",
        }}
      >
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full opacity-20"
            style={{
              background: "radial-gradient(circle, white 0%, transparent 70%)",
              animation: "float 8s ease-in-out infinite",
            }}
          />
          <div
            className="absolute top-1/2 -right-48 w-[500px] h-[500px] rounded-full opacity-15"
            style={{
              background: "radial-gradient(circle, white 0%, transparent 70%)",
              animation: "float 6s ease-in-out infinite reverse",
            }}
          />
          {/* Grid Pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-fade-in"
              style={{
                background: "rgba(255, 255, 255, 0.15)",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                color: "white",
                backdropFilter: "blur(10px)",
              }}
            >
              <Sparkles className="w-4 h-4" />
              Platform Kesehatan Digital Terpercaya #1
            </div>

            {/* Heading */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight animate-fade-in-up"
              style={{ animationDelay: "0.1s" }}
            >
              Kesehatan Anda,{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #a7f3d0, #67e8f9)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Prioritas Kami
              </span>
            </h1>

            <p
              className="mt-5 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Temukan dokter spesialis terbaik, jadwalkan konsultasi, dan dapatkan
              perawatan kesehatan berkualitas — semuanya dalam satu platform.
            </p>

            {/* Stats Row */}
            <div
              className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto animate-fade-in-up"
              style={{ animationDelay: "0.3s" }}
            >
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl p-4 text-center"
                  style={{
                    background: "rgba(255, 255, 255, 0.1)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div className="text-2xl font-black text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/70 font-medium mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z"
              fill="#f8fafc"
            />
          </svg>
        </div>
      </section>

      {/* ===========================
          SEARCH SECTION
      =========================== */}
      <section className="relative -mt-2 pb-4 z-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div
            className="rounded-3xl p-6 sm:p-8 shadow-2xl"
            style={{
              background: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(255, 255, 255, 0.8)",
              boxShadow:
                "0 20px 60px rgba(13, 148, 136, 0.12), 0 8px 24px rgba(0, 0, 0, 0.06)",
            }}
          >
            <p className="text-sm font-semibold text-teal-600 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Search className="w-4 h-4" />
              Cari Dokter
            </p>
            <form
              onSubmit={handleSearch}
              className="flex flex-col sm:flex-row gap-3"
              id="search-form"
            >
              <div className="flex-1 relative">
                <Stethoscope className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="search-spesialisasi"
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 outline-none"
                  style={{
                    background: "#f8fafc",
                    border: "1.5px solid #e2e8f0",
                    color: "#0f172a",
                  }}
                  placeholder="Spesialisasi, misal: Jantung, Anak..."
                  value={spesialisasi}
                  onChange={(e) => setSpesialisasi(e.target.value)}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#0d9488";
                    e.target.style.boxShadow = "0 0 0 3px rgba(13, 148, 136, 0.1)";
                    e.target.style.background = "white";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#e2e8f0";
                    e.target.style.boxShadow = "none";
                    e.target.style.background = "#f8fafc";
                  }}
                />
              </div>
              <div className="flex-1 relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="search-hari"
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 outline-none"
                  style={{
                    background: "#f8fafc",
                    border: "1.5px solid #e2e8f0",
                    color: "#0f172a",
                  }}
                  placeholder="Hari praktik, misal: Senin..."
                  value={hari}
                  onChange={(e) => setHari(e.target.value)}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#0d9488";
                    e.target.style.boxShadow = "0 0 0 3px rgba(13, 148, 136, 0.1)";
                    e.target.style.background = "white";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#e2e8f0";
                    e.target.style.boxShadow = "none";
                    e.target.style.background = "#f8fafc";
                  }}
                />
              </div>
              <button
                id="search-btn"
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-bold text-white transition-all duration-200 shrink-0"
                style={{
                  background: loading
                    ? "#94a3b8"
                    : "linear-gradient(135deg, #0d9488, #0891b2)",
                  boxShadow: loading ? "none" : "0 4px 15px rgba(13, 148, 136, 0.35)",
                }}
              >
                {loading ? (
                  <div className="spinner w-4 h-4" style={{ borderColor: "rgba(255,255,255,0.3)", borderTopColor: "white" }} />
                ) : (
                  <Search className="w-4 h-4" />
                )}
                {loading ? "Mencari..." : "Cari Dokter"}
              </button>
            </form>

            {/* Quick Filter Chips */}
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-xs text-slate-400 font-medium py-1.5">
                Populer:
              </span>
              {SPECIALIZATIONS.map((spec) => (
                <button
                  key={spec}
                  onClick={() => handleSpecClick(spec)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-200"
                  style={{
                    background:
                      spesialisasi === spec
                        ? "rgba(13, 148, 136, 0.12)"
                        : "#f1f5f9",
                    color: spesialisasi === spec ? "#0d9488" : "#64748b",
                    border: `1px solid ${
                      spesialisasi === spec
                        ? "rgba(13, 148, 136, 0.3)"
                        : "#e2e8f0"
                    }`,
                  }}
                >
                  {spec}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===========================
          DOCTOR LIST SECTION
      =========================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {hasSearched && (spesialisasi || hari)
                ? `Hasil Pencarian`
                : "Semua Dokter Tersedia"}
            </h2>
            {!loading && (
              <p className="text-slate-500 text-sm mt-1">
                {dokters.length} dokter ditemukan
              </p>
            )}
          </div>
          {spesialisasi && (
            <button
              onClick={() => {
                setSpesialisasi("");
                fetchDokters("", hari);
              }}
              className="text-sm text-teal-600 hover:text-teal-700 font-semibold flex items-center gap-1"
            >
              Reset filter
            </button>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="rounded-2xl p-6"
                style={{
                  background: "white",
                  border: "1px solid #e2e8f0",
                  animation: `fadeInUp 0.5s ease forwards`,
                  animationDelay: `${i * 0.07}s`,
                  opacity: 0,
                }}
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="skeleton w-14 h-14 rounded-full" />
                  <div className="flex-1">
                    <div className="skeleton h-4 w-3/4 mb-2" />
                    <div className="skeleton h-3 w-1/2" />
                  </div>
                </div>
                <div className="space-y-2.5">
                  <div className="skeleton h-3 w-full" />
                  <div className="skeleton h-3 w-2/3" />
                </div>
                <div className="skeleton h-10 w-full mt-5 rounded-xl" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && dokters.length === 0 && (
          <div
            className="text-center py-20 rounded-3xl"
            style={{
              background: "white",
              border: "2px dashed #e2e8f0",
            }}
          >
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "#f1f5f9" }}>
              <Stethoscope className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">
              Dokter Tidak Ditemukan
            </h3>
            <p className="text-slate-500 text-sm mt-2 max-w-xs mx-auto">
              Coba ubah filter pencarian atau hapus kata kunci agar lebih banyak
              dokter muncul.
            </p>
            <button
              onClick={() => {
                setSpesialisasi("");
                setHari("");
                fetchDokters("", "");
              }}
              className="mt-6 text-sm font-semibold text-teal-600 hover:text-teal-700 underline underline-offset-2"
            >
              Tampilkan Semua Dokter
            </button>
          </div>
        )}

        {/* Doctor Cards Grid */}
        {!loading && dokters.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dokters.map((dokter, i) => (
              <DoctorCard key={dokter.id} dokter={dokter} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* ===========================
          FEATURES SECTION
      =========================== */}
      <section
        className="py-20"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(13, 148, 136, 0.04) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">
              Kenapa Pilih MedPlatform?
            </h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto">
              Layanan kesehatan digital yang dirancang untuk memberikan kemudahan
              dan kenyamanan bagi Anda.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: "Dokter Terverifikasi",
                desc: "Semua dokter telah melalui verifikasi ketat untuk memastikan kualitas layanan terbaik.",
                color: "#0d9488",
                bg: "rgba(13, 148, 136, 0.06)",
              },
              {
                icon: HeartPulse,
                title: "Resep Digital",
                desc: "Dapatkan resep digital dari dokter yang bisa langsung ditebus di apotek online kami.",
                color: "#6366f1",
                bg: "rgba(99, 102, 241, 0.06)",
              },
              {
                icon: Star,
                title: "Layanan 24/7",
                desc: "Akses platform kapan saja dan di mana saja untuk kesehatan yang tidak pernah berhenti.",
                color: "#f59e0b",
                bg: "rgba(245, 158, 11, 0.06)",
              },
            ].map((feat, i) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl p-7 card-premium"
                  style={{
                    animationDelay: `${i * 0.15}s`,
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                    style={{ background: feat.bg }}
                  >
                    <Icon className="w-6 h-6" style={{ color: feat.color }} />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

// ===========================
// DOCTOR CARD COMPONENT
// ===========================
function DoctorCard({ dokter, index }: { dokter: any; index: number }) {
  const [hovered, setHovered] = useState(false);
  const initials = dokter.nama
    ?.split(" ")
    .slice(0, 2)
    .map((w: string) => w[0])
    .join("")
    .toUpperCase();

  const AVATAR_COLORS = [
    { from: "#0d9488", to: "#0891b2" },
    { from: "#6366f1", to: "#8b5cf6" },
    { from: "#f59e0b", to: "#f97316" },
    { from: "#10b981", to: "#059669" },
    { from: "#ec4899", to: "#db2777" },
  ];
  const color = AVATAR_COLORS[index % AVATAR_COLORS.length];

  return (
    <div
      className="rounded-2xl overflow-hidden cursor-pointer group"
      style={{
        background: "white",
        border: `1px solid ${hovered ? "rgba(13, 148, 136, 0.25)" : "#e2e8f0"}`,
        boxShadow: hovered
          ? "0 12px 40px rgba(13, 148, 136, 0.14), 0 4px 16px rgba(0,0,0,0.06)"
          : "0 2px 8px rgba(15, 23, 42, 0.05)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        animation: `fadeInUp 0.5s ease forwards`,
        animationDelay: `${index * 0.08}s`,
        opacity: 0,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top Accent Bar */}
      <div
        style={{
          height: "3px",
          background: `linear-gradient(90deg, ${color.from}, ${color.to})`,
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />

      <div className="p-6">
        {/* Doctor Header */}
        <div className="flex items-center gap-4 mb-5">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-base shadow-md shrink-0"
            style={{
              background: `linear-gradient(135deg, ${color.from}, ${color.to})`,
              boxShadow: `0 4px 15px ${color.from}40`,
            }}
          >
            {initials || <UserRound className="w-6 h-6" />}
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-slate-900 text-base leading-snug truncate">
              {dokter.nama}
            </h3>
            <span
              className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full mt-1"
              style={{
                background: `${color.from}15`,
                color: color.from,
                border: `1px solid ${color.from}25`,
              }}
            >
              <Stethoscope className="w-3 h-3" />
              {dokter.profilDokter?.spesialisasi || "Umum"}
            </span>
          </div>
        </div>

        {/* Schedule Info */}
        <div
          className="rounded-xl p-4 space-y-2.5"
          style={{ background: "#f8fafc", border: "1px solid #f1f5f9" }}
        >
          {dokter.profilDokter?.jadwalHari && (
            <div className="flex items-start gap-2.5">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-teal-500 mt-0.5" />
              <span className="text-xs text-slate-600 font-medium leading-relaxed">
                {dokter.profilDokter.jadwalHari}
              </span>
            </div>
          )}
          {dokter.profilDokter?.jadwalJam && (
            <div className="flex items-center gap-2.5">
              <Clock className="h-3.5 w-3.5 shrink-0 text-teal-500" />
              <span className="text-xs text-slate-600 font-medium">
                {dokter.profilDokter.jadwalJam}
              </span>
            </div>
          )}
        </div>

        {/* CTA Button */}
        <button
          id={`book-dokter-${dokter.id}`}
          onClick={() =>
            (window.location.href = `/konsultasi/booking/${dokter.id}`)
          }
          className="mt-5 w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
          style={{
            background: hovered
              ? `linear-gradient(135deg, ${color.from}, ${color.to})`
              : "#f8fafc",
            color: hovered ? "white" : color.from,
            border: `1.5px solid ${hovered ? "transparent" : `${color.from}30`}`,
            boxShadow: hovered ? `0 4px 15px ${color.from}40` : "none",
          }}
        >
          Buat Janji Konsultasi
          <ChevronRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </div>
  );
}
