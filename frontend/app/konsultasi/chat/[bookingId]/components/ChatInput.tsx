"use client";

import { Send } from "lucide-react";
import { Button } from "../../../../../components/ui/button";
import { Input } from "../../../../../components/ui/input";

export default function ChatInput({ pesan, setPesan, handleSend, sending }: any) {
  return (
    <div className="bg-white/90 backdrop-blur-xl px-5 py-4 border-t border-zinc-100 shrink-0">
      <form onSubmit={handleSend} className="flex gap-3 items-center">
        <Input
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          placeholder="Ketik pesan konsultasi Anda..."
          className="flex-1 bg-zinc-50/80 border-zinc-200 focus-visible:ring-teal-500 rounded-2xl h-12 px-5 text-sm shadow-inner"
          disabled={sending}
        />
        <Button
          type="submit"
          disabled={sending || !pesan.trim()}
          className="bg-gradient-to-br from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white rounded-2xl h-12 w-12 p-0 flex items-center justify-center shadow-lg shadow-teal-500/30 transition-all disabled:opacity-50"
        >
          <Send className="w-5 h-5" />
        </Button>
      </form>
      <p className="text-center text-[11px] text-zinc-400 mt-2">Percakapan ini bersifat rahasia dan aman 🔒</p>
    </div>
  );
}
