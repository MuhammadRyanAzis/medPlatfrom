"use client";

import { Search } from "lucide-react";

export default function ApotekSearchBar({ searchTerm, setSearchTerm }: any) {
  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
      <input
        id="apotek-search"
        type="text"
        placeholder="Cari obat atau vitamin..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full pl-12 pr-6 py-4 rounded-2xl text-sm font-medium outline-none transition-all duration-200"
        style={{
          background: "white",
          border: "1.5px solid #e2e8f0",
          color: "#0f172a",
          boxShadow: "0 2px 8px rgba(15,23,42,0.05)",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = "#f59e0b";
          e.target.style.boxShadow = "0 0 0 3px rgba(245,158,11,0.1)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "#e2e8f0";
          e.target.style.boxShadow = "0 2px 8px rgba(15,23,42,0.05)";
        }}
      />
    </div>
  );
}
