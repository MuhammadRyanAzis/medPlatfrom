"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "../../../lib/api";
import {
  Activity, User, Mail, Lock, Phone, MapPin,
  Eye, EyeOff, ArrowRight, CheckCircle2,
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    password: "",
    nomorTelepon: "",
    alamat: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/register-pasien", formData);
      router.push("/auth/login?registered=true");
    } catch (err: any) {
      setError(err.response?.data?.message || "Terjadi kesalahan saat mendaftar");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    background: "#f8fafc",
    border: "1.5px solid #e2e8f0",
    color: "#0f172a",
  };

  const inputClass =
    "w-full pl-10 pr-4 py-3.5 rounded-xl text-sm font-medium outline-none transition-all duration-200";

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = "#0d9488";
    e.target.style.boxShadow = "0 0 0 3px rgba(13,148,136,0.1)";
    e.target.style.background = "white";
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = "#e2e8f0";
    e.target.style.boxShadow = "none";
    e.target.style.background = "#f8fafc";
  };

  const BENEFITS = [
    "Konsultasi dengan 50+ dokter spesialis",
    "Resep digital yang aman dan legal",
    "Apotek online tanpa antrian",
    "Riwayat kesehatan terpusat",
  ];

  return (
    <div
      className="min-h-screen flex"
      style={{ background: "linear-gradient(135deg, #f0fdfa 0%, #f8fafc 50%, #eef2ff 100%)" }}
    >
      {/* ─── Left Decorative Panel ─── */}
      <div
        className="hidden lg:flex flex-col justify-between w-[40%] p-12 relative overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #6366f1 0%, #0891b2 55%, #0d9488 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div
          className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, white 0%, transparent 70%)",
            transform: "translate(30%, -30%)",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-white text-xl">MedPlatform</span>
          </div>
        </div>

        <div className="relative z-10 space-y-8">
          <div>
            <h2 className="text-4xl font-black text-white leading-tight">
              Bergabung Bersama<br />Ribuan Pasien
            </h2>
            <p className="mt-4 text-white/70 text-base max-w-xs leading-relaxed">
              Mulai perjalanan kesehatan Anda dengan mendaftar gratis — tanpa biaya tersembunyi.
            </p>
          </div>

          <div className="space-y-3">
            {BENEFITS.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
                <span className="text-white/80 text-sm font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-white/40 text-xs">
          © 2025 MedPlatform. All rights reserved.
        </div>
      </div>

      {/* ─── Right Form Panel ─── */}
      <div className="flex-1 flex items-center justify-center px-6 py-10 overflow-y-auto">
        <div className="w-full max-w-lg">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2 justify-center mb-6">
            <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-md">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-slate-800 text-xl">MedPlatform</span>
          </div>

          <div className="mb-7">
            <h1 className="text-3xl font-black text-slate-900">Buat Akun Baru ✨</h1>
            <p className="mt-2 text-slate-500">
              Sudah punya akun?{" "}
              <Link href="/auth/login" className="text-teal-600 font-semibold hover:text-teal-700">
                Masuk di sini
              </Link>
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div
              className="mb-5 px-4 py-3.5 rounded-xl text-sm font-medium flex items-start gap-2.5 animate-scale-in"
              style={{
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.2)",
                color: "#dc2626",
              }}
            >
              <span className="shrink-0">⚠️</span>
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4" id="register-form">
            {/* Nama */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nama Lengkap</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  id="register-nama"
                  name="nama" type="text" required
                  value={formData.nama} onChange={handleChange}
                  placeholder="Nama lengkap Anda"
                  className={inputClass} style={inputStyle}
                  onFocus={handleFocus} onBlur={handleBlur}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  id="register-email"
                  name="email" type="email" required
                  value={formData.email} onChange={handleChange}
                  placeholder="anda@email.com"
                  className={inputClass} style={inputStyle}
                  onFocus={handleFocus} onBlur={handleBlur}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  id="register-password"
                  name="password" type={showPassword ? "text" : "password"} required
                  value={formData.password} onChange={handleChange}
                  placeholder="Min. 8 karakter"
                  className={`${inputClass} pr-12`} style={inputStyle}
                  onFocus={handleFocus} onBlur={handleBlur}
                />
                <button
                  type="button"
                  id="toggle-register-password"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Nomor Telepon & Alamat Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nomor Telepon</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input
                    id="register-telepon"
                    name="nomorTelepon" type="tel" required
                    value={formData.nomorTelepon} onChange={handleChange}
                    placeholder="08xxxxxxxxxx"
                    className={inputClass} style={inputStyle}
                    onFocus={handleFocus} onBlur={handleBlur}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Alamat</label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input
                    id="register-alamat"
                    name="alamat" type="text" required
                    value={formData.alamat} onChange={handleChange}
                    placeholder="Kota / Kabupaten"
                    className={inputClass} style={inputStyle}
                    onFocus={handleFocus} onBlur={handleBlur}
                  />
                </div>
              </div>
            </div>

            {/* Terms Notice */}
            <p className="text-xs text-slate-400 leading-relaxed">
              Dengan mendaftar, Anda menyetujui{" "}
              <span className="text-teal-600 font-medium cursor-pointer hover:underline">Syarat & Ketentuan</span>{" "}
              dan{" "}
              <span className="text-teal-600 font-medium cursor-pointer hover:underline">Kebijakan Privasi</span>{" "}
              MedPlatform.
            </p>

            {/* Submit */}
            <button
              id="register-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-bold text-white transition-all duration-200"
              style={{
                background: loading
                  ? "#94a3b8"
                  : "linear-gradient(135deg, #6366f1, #0d9488)",
                boxShadow: loading ? "none" : "0 4px 20px rgba(99,102,241,0.3)",
              }}
            >
              {loading ? (
                <div
                  className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                  style={{ animation: "spin 0.8s linear infinite" }}
                />
              ) : (
                <>
                  Daftar Sekarang — Gratis
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
