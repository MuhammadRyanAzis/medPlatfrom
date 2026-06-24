"use client";

import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { useAuth } from "../../lib/useAuth";
import { useToast } from "../../components/ToastProvider";
import Navbar from "../../components/Navbar";
import { Stethoscope } from "lucide-react";
import ApotekHeader from "./components/ApotekHeader";
import ApotekSearchBar from "./components/ApotekSearchBar";
import ObatCard from "./components/ObatCard";
import CheckoutPaymentModal from "../konsultasi/chat/[bookingId]/components/CheckoutPaymentModal";

export default function ApotekPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { addToast } = useToast();

  const [obats, setObats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState<{ [obatId: number]: number }>({});
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);

  useEffect(() => {
    fetchObats();
  }, []);

  const fetchObats = async () => {
    try {
      const res = await api.get("/master/obat");
      const obatBebas = res.data.filter((o: any) => o.kategori === "BEBAS");
      setObats(obatBebas);
    } catch (error) {
      addToast("Gagal memuat katalog obat", "error");
    } finally {
      setLoading(false);
    }
  };

  const filteredObat = obats.filter((o) => o.nama.toLowerCase().includes(searchTerm.toLowerCase()));

  const addToCart = (obat: any) => {
    if (!user) {
      addToast("Silakan login untuk berbelanja", "error");
      return;
    }
    setCart((prev) => {
      const curr = prev[obat.id] || 0;
      if (curr >= obat.stok) {
        addToast(`Stok ${obat.nama} terbatas!`, "error");
        return prev;
      }
      return { ...prev, [obat.id]: curr + 1 };
    });
  };

  const removeFromCart = (obatId: number) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newCart[obatId] > 1) {
        newCart[obatId]--;
      } else {
        delete newCart[obatId];
      }
      return newCart;
    });
  };

  const getCartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [id, qty]) => {
      const obat = obats.find((o) => o.id === Number(id));
      return total + (obat ? obat.harga * qty : 0);
    }, 0);
  };

  const getCheckoutData = () => {
    return {
      obatItems: Object.entries(cart).map(([id, qty]) => ({
        obatId: Number(id),
        jumlah: qty,
      })),
      totalHarga: getCartTotal(),
      keterangan: "Pembelian Obat Bebas",
    };
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center animate-pulse">
          <Stethoscope className="w-8 h-8 text-orange-400" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-28">
        <ApotekHeader 
          getCartCount={getCartCount} 
          getCartTotal={getCartTotal} 
          setShowCheckoutModal={setShowCheckoutModal} 
        />

        <div className="mt-8 mb-6 max-w-md relative z-20">
          <ApotekSearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredObat.map((obat, i) => (
            <ObatCard 
              key={obat.id}
              obat={obat}
              qty={cart[obat.id] || 0}
              isOutOfStock={obat.stok === 0}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              i={i}
            />
          ))}
          {filteredObat.length === 0 && (
            <div className="col-span-full py-20 text-center text-slate-400">
              Obat tidak ditemukan.
            </div>
          )}
        </div>
      </div>

      <CheckoutPaymentModal
        isOpen={showCheckoutModal}
        onClose={() => setShowCheckoutModal(false)}
        bookingId={0}
        checkoutData={getCheckoutData()}
        onSuccess={() => {
          setCart({});
          fetchObats();
        }}
      />
    </div>
  );
}
