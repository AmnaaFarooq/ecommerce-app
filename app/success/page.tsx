"use client";
import { useEffect, useRef } from "react"; // Added useRef
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function SuccessPage() {
  const { clearCart } = useCart();
  
  // This ref starts as 'false' and survives re-renders
  const hasCleared = useRef(false);

  useEffect(() => {
    // Only execute if it hasn't happened yet
    if (!hasCleared.current) {
      clearCart();
      hasCleared.current = true; // Lock the gate
    }
  }, [clearCart]);

  return (
    <div className="min-h-screen bg-[#ffde00] flex items-center justify-center p-6">
      <div className="bg-black text-white p-12 border-4 border-black max-w-xl w-full shadow-[20px_20px_0px_0px_rgba(0,0,0,1)]">
        <h1 className="text-5xl font-normal italic uppercase tracking-tighter mb-4">
          Payment // Verified
        </h1>
        <p className="text-sm uppercase tracking-[0.3em] mb-8 text-gray-400">
          Transaction complete. Gear is entering deployment phase.
        </p>
        <Link 
          href="/home" 
          className="inline-block bg-white text-black px-10 py-4 uppercase font-normal hover:bg-gray-200 transition-all border-2 border-white"
        >
          Return to HQ
        </Link>
      </div>
    </div>
  );
}