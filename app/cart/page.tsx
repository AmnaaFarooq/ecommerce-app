"use client";

import { useCart } from "@/context/CartContext";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";

export default function CartPage() {
  const { cart, totalPrice } = useCart();
  const { isLoaded, userId } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !userId) router.push("/sign-in");
  }, [isLoaded, userId, router]);

  if (!isLoaded) return <div className="p-20 text-center font-normal uppercase tracking-widest">Accessing Kit...</div>;

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-20 text-center">
        <h1 className="text-4xl font-normal italic uppercase mb-8">Your Kit is Empty</h1>
        <Link href="/home" className="bg-[#ffde00] border-2 border-black px-8 py-4 uppercase font-normal hover:bg-white transition-all inline-block">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 mt-10">
      <h1 className="text-5xl font-normal italic uppercase tracking-tighter mb-10 border-b-8 border-black pb-4">
        Shopping Kit <span className="text-gray-500">[{cart.length}]</span>
      </h1>
      
      <div className="space-y-0 border-t-2 border-black">
        {cart.map((item) => (
          <div key={item.id} className="bg-white p-6 border-b-2 border-black flex items-center justify-between gap-6 hover:bg-[#fcfcfc] transition-colors">
            <div className="flex items-center gap-8">
              <div className="w-24 h-24 border-2 border-black bg-gray-100 shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale" />
              </div>
              <div>
                <h2 className="text-xl font-normal uppercase tracking-tight">{item.name}</h2>
                <p className="text-xs font-normal text-gray-400 uppercase tracking-widest">
                  Unit Price: {item.price} // Qty: {item.quantity}
                </p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="font-normal text-2xl italic">
                Rs. {(parseInt(item.price.replace(/[^0-9]/g, "")) * item.quantity).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Section */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left Side: Policy Note */}
        <div className="border-2 border-black p-6 bg-black text-white">
          <h3 className="text-[10px] font-normal tracking-[0.3em] uppercase mb-2">Technical Note</h3>
          <p className="text-[10px] leading-relaxed text-gray-400 uppercase font-normal">
            Equipment is guaranteed against manufacturing defects for the life of the product. Built for urban operation.
          </p>
        </div>

        {/* Right Side: Total and Proceed */}
        <div className="bg-white p-8 border-2 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex justify-between items-center mb-8">
            <span className="text-xs font-normal uppercase tracking-widest">Subtotal:</span>
            <span className="text-4xl font-normal italic">
              Rs. {totalPrice.toLocaleString()}
            </span>
          </div>
          
          <div className="flex flex-col gap-4">
            {/* The Main Yellow Button */}
            <button 
              onClick={() => router.push('/checkout')}
              className="w-full bg-[#ffde00] border-2 border-black text-black py-5 text-xl font-normal uppercase italic hover:bg-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none"
            >
              Proceed to Checkout
            </button>
            
            <Link href="/home" className="text-center text-[10px] font-normal uppercase tracking-widest hover:underline decoration-1 underline-offset-4">
              [ Continue Shopping ]
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}