"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api, setToken, setUser } from "../../../lib/api";
import { Activity, Mail, Lock, Eye, EyeOff, ArrowRight, Stethoscope, HeartPulse } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await api.post("/auth/login", { email, password });
      const data = response.data;
      setToken(data.access_token);
      setUser({ id: data.id, role: data.role, nama: data.nama, email: data.email });
      if (data.role === "PASIEN") router.push("/dashboard/pasien");
      else if (data.role === "DOKTER") router.push("/dashboard/dokter");
      else router.push("/");
    } catch (err: any) {
      setError(err.response?.data?.message || "Email atau password salah.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: "linear-gradient(135deg, #f0fdfa 0%, #f8fafc 50%, #eef2ff 100%)" }}
    >
      {/* ─── Left Decorative Panel ─── */}
      <div
        className="hidden lg:flex flex-col justify-between w-[42%] xl:w-[46%] p-12 relative overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #0d9488 0%, #0891b2 55%, #6366f1 100%)",
        }}
      >
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Blob */}
        <div
          className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, white 0%, transparent 70%)",
            transform: "translate(-30%, 30%)",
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
              Kesehatan Anda<br />dalam Satu Platform
            </h2>
            <p className="mt-4 text-white/70 text-base leading-relaxed max-w-xs">
              Konsultasi dokter, resep digital, dan apotek online — semua mudah dan terpercaya.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Stethoscope, label: "50+ Dokter", sub: "Terverifikasi" },
              { icon: HeartPulse, label: "10K+ Pasien", sub: "Terlayani" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl p-4"
                  style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}
                >
                  <Icon className="w-5 h-5 text-white/80 mb-2" />
                  <div className="text-white font-bold text-base">{item.label}</div>
                  <div className="text-white/60 text-xs">{item.sub}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 text-white/40 text-xs">
          © 2025 MedPlatform. All rights reserved.
        </div>
      </div>

      {/* ─── Right Form Panel ─── */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2 justify-center mb-8">
            <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-md">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-slate-800 text-xl">MedPlatform</span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-black text-slate-900">Selamat Datang 👋</h1>
            <p className="mt-2 text-slate-500">
              Belum punya akun?{" "}
              <Link href="/auth/register" className="text-teal-600 font-semibold hover:text-teal-700 transition-colors">
                Daftar gratis
              </Link>
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div
              className="mb-5 px-4 py-3.5 rounded-xl text-sm font-medium flex items-start gap-2.5 animate-scale-in"
              style={{
                background: "rgba(239, 68, 68, 0.08)",
                border: "1px solid rgba(239, 68, 68, 0.2)",
                color: "#dc2626",
              }}
            >
              <span className="shrink-0 text-base">⚠️</span>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5" id="login-form">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
                />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="anda@email.com"
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl text-sm font-medium outline-none transition-all duration-200"
                  style={{
                    background: "#f8fafc",
                    border: "1.5px solid #e2e8f0",
                    color: "#0f172a",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#0d9488";
                    e.target.style.boxShadow = "0 0 0 3px rgba(13,148,136,0.1)";
                    e.target.style.background = "white";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#e2e8f0";
                    e.target.style.boxShadow = "none";
                    e.target.style.background = "#f8fafc";
                  }}
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3.5 rounded-xl text-sm font-medium outline-none transition-all duration-200"
                  style={{
                    background: "#f8fafc",
                    border: "1.5px solid #e2e8f0",
                    color: "#0f172a",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#0d9488";
                    e.target.style.boxShadow = "0 0 0 3px rgba(13,148,136,0.1)";
                    e.target.style.background = "white";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#e2e8f0";
                    e.target.style.boxShadow = "none";
                    e.target.style.background = "#f8fafc";
                  }}
                />
                <button
                  type="button"
                  id="toggle-password-visibility"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="login-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-bold text-white transition-all duration-200 mt-2"
              style={{
                background: loading
                  ? "#94a3b8"
                  : "linear-gradient(135deg, #0d9488, #0891b2)",
                boxShadow: loading ? "none" : "0 4px 20px rgba(13,148,136,0.35)",
              }}
            >
              {loading ? (
                <div
                  className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                  style={{ animation: "spin 0.8s linear infinite" }}
                />
              ) : (
                <>
                  Masuk Sekarang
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
