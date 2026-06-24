"use client";

export default function DashboardHeader({ user }: any) {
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
        background: "linear-gradient(135deg, #0d9488 0%, #0891b2 60%, #6366f1 100%)",
      }}
    >
      {/* BG pattern */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, white 0%, transparent 70%)" }}
      />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-2xl font-black text-white shadow-xl shrink-0">
          {initials}
        </div>
        <div>
          <p className="text-white/70 text-sm font-medium mb-1">Selamat datang kembali,</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
            {user?.nama}
          </h1>
          <p className="text-white/60 text-sm mt-1">
            Pasien MedPlatform · Semoga selalu sehat! 💚
          </p>
        </div>
      </div>
    </div>
  );
}
