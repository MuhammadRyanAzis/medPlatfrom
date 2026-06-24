"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getUser, logout } from "../lib/api";
import { Activity, LogOut, User, Menu, X, ChevronDown, Stethoscope } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [user, setUserData] = useState<any>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setUserData(getUser());
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname.startsWith("/auth")) return null;

  const navLinkClass =
    "relative text-slate-600 hover:text-teal-600 font-medium text-sm transition-colors duration-200 py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-teal-500 after:transition-all after:duration-300 hover:after:w-full";

  const activeLinkClass =
    "relative text-teal-600 font-semibold text-sm py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-teal-500";

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <nav
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/85 backdrop-blur-2xl border-b border-white/60 shadow-sm shadow-slate-200/60"
            : "bg-white/70 backdrop-blur-xl border-b border-white/40"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center gap-8">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 shrink-0 group"
              id="nav-logo"
            >
              <div className="relative">
                <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center shadow-md shadow-teal-500/30 group-hover:shadow-teal-500/50 transition-shadow">
                  <Activity className="h-4.5 w-4.5 text-white" />
                </div>
                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-white animate-pulse-ring" />
              </div>
              <div>
                <span className="font-bold text-slate-800 text-base leading-none block">
                  Med<span className="text-teal-600">Platform</span>
                </span>
                <span className="text-[10px] text-slate-400 font-medium leading-none tracking-wide">
                  Kesehatan Digital
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-7 flex-1">
              {(!user || user.role === "PASIEN") && (
                <Link
                  href="/"
                  className={isActive("/") ? activeLinkClass : navLinkClass}
                  id="nav-cari-dokter"
                >
                  Cari Dokter
                </Link>
              )}

              {user?.role === "PASIEN" && (
                <>
                  <Link
                    href="/apotek"
                    className={isActive("/apotek") ? activeLinkClass : navLinkClass}
                    id="nav-apotek"
                  >
                    Apotek
                  </Link>
                  <Link
                    href="/dashboard/pasien"
                    className={
                      isActive("/dashboard/pasien")
                        ? activeLinkClass
                        : navLinkClass
                    }
                    id="nav-dashboard-pasien"
                  >
                    Dashboard Saya
                  </Link>
                </>
              )}

              {(user?.role === "DOKTER" || user?.role === "ADMIN") && (
                <Link
                  href="/dashboard/dokter"
                  className={
                    isActive("/dashboard/dokter")
                      ? activeLinkClass
                      : navLinkClass
                  }
                  id="nav-panel-dokter"
                >
                  Panel Dokter
                </Link>
              )}
            </div>

            {/* Desktop Auth */}
            <div className="hidden md:flex items-center gap-3 shrink-0">
              {user ? (
                <div className="flex items-center gap-3">
                  {/* User Chip */}
                  <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/80 rounded-full pl-2.5 pr-4 py-1.5">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm ${
                        user.role === "DOKTER"
                          ? "bg-gradient-to-br from-indigo-500 to-indigo-600"
                          : "bg-gradient-to-br from-teal-500 to-teal-600"
                      }`}
                    >
                      {user.nama?.charAt(0)?.toUpperCase()}
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="text-xs font-semibold text-slate-800 leading-none max-w-[120px] truncate">
                        {user.nama}
                      </span>
                      <span
                        className={`text-[10px] font-medium leading-none mt-0.5 ${
                          user.role === "DOKTER"
                            ? "text-indigo-500"
                            : "text-teal-500"
                        }`}
                      >
                        {user.role}
                      </span>
                    </div>
                  </div>

                  {/* Logout Button */}
                  <button
                    onClick={logout}
                    id="nav-logout-btn"
                    className="flex items-center gap-1.5 text-sm font-medium text-rose-500 hover:text-rose-600 hover:bg-rose-50 border border-rose-100 hover:border-rose-200 px-3.5 py-2 rounded-full transition-all duration-200"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Keluar
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2.5">
                  <Link
                    href="/auth/login"
                    id="nav-login-btn"
                    className="text-slate-600 hover:text-teal-600 font-semibold text-sm px-4 py-2 rounded-full transition-colors duration-200"
                  >
                    Masuk
                  </Link>
                  <Link
                    href="/auth/register"
                    id="nav-register-btn"
                    className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold text-sm px-5 py-2 rounded-full shadow-md shadow-teal-500/25 hover:shadow-teal-500/40 transition-all duration-200"
                  >
                    Daftar Gratis
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                id="nav-mobile-toggle"
                className="p-2 rounded-xl text-slate-500 hover:text-teal-600 hover:bg-slate-100/80 transition-all duration-200"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200/60 bg-white/95 backdrop-blur-xl animate-fade-in">
            <div className="px-4 py-4 space-y-1">
              {(!user || user.role === "PASIEN") && (
                <Link
                  href="/"
                  className="flex items-center gap-3 text-slate-700 hover:text-teal-600 hover:bg-teal-50/60 font-medium text-sm py-3 px-4 rounded-xl transition-all"
                >
                  <Stethoscope className="h-4 w-4 text-teal-500 shrink-0" />
                  Cari Dokter
                </Link>
              )}

              {user?.role === "PASIEN" && (
                <>
                  <Link
                    href="/apotek"
                    className="flex items-center gap-3 text-slate-700 hover:text-teal-600 hover:bg-teal-50/60 font-medium text-sm py-3 px-4 rounded-xl transition-all"
                  >
                    <span className="text-lg">💊</span>
                    Apotek Online
                  </Link>
                  <Link
                    href="/dashboard/pasien"
                    className="flex items-center gap-3 text-slate-700 hover:text-teal-600 hover:bg-teal-50/60 font-medium text-sm py-3 px-4 rounded-xl transition-all"
                  >
                    <User className="h-4 w-4 text-teal-500 shrink-0" />
                    Dashboard Saya
                  </Link>
                </>
              )}

              {(user?.role === "DOKTER" || user?.role === "ADMIN") && (
                <Link
                  href="/dashboard/dokter"
                  className="flex items-center gap-3 text-slate-700 hover:text-indigo-600 hover:bg-indigo-50/60 font-medium text-sm py-3 px-4 rounded-xl transition-all"
                >
                  <Activity className="h-4 w-4 text-indigo-500 shrink-0" />
                  Panel Dokter
                </Link>
              )}

              <div className="pt-3 border-t border-slate-100">
                {user ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                          user.role === "DOKTER"
                            ? "bg-gradient-to-br from-indigo-500 to-indigo-600"
                            : "bg-gradient-to-br from-teal-500 to-teal-600"
                        }`}
                      >
                        {user.nama?.charAt(0)?.toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 text-sm">
                          {user.nama}
                        </p>
                        <p
                          className={`text-xs font-medium ${
                            user.role === "DOKTER"
                              ? "text-indigo-500"
                              : "text-teal-500"
                          }`}
                        >
                          {user.role}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={logout}
                      className="flex items-center justify-center gap-2 w-full text-sm font-semibold text-rose-500 hover:text-rose-600 hover:bg-rose-50 py-3 rounded-xl border border-rose-100 transition-all"
                    >
                      <LogOut className="h-4 w-4" />
                      Keluar dari Akun
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5">
                    <Link
                      href="/auth/login"
                      className="flex items-center justify-center text-teal-600 font-semibold text-sm py-3 rounded-xl border border-teal-200 hover:bg-teal-50 transition-all"
                    >
                      Masuk
                    </Link>
                    <Link
                      href="/auth/register"
                      className="flex items-center justify-center bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold text-sm py-3 rounded-xl shadow-md shadow-teal-500/25 transition-all"
                    >
                      Daftar Gratis
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
