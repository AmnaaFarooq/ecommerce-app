"use client";

import { useCart } from "@/context/CartContext";
import { useAuth } from "@clerk/nextjs";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

const DUMMY_PRODUCTS = [
  { id: 1, name: "Wireless Bluetooth Headphones - High Bass", price: "Rs. 1,250", image: "https://picsum.photos/seed/1/600/600", desc: "Premium sound quality with deep bass and 20-hour battery life." },
  { id: 2, name: "Smart Watch Series 9 with Health Tracker", price: "Rs. 4,500", image: "https://picsum.photos/seed/2/600/600", desc: "Track your heart rate, sleep, and workouts with this sleek series 9 watch." },
  { id: 3, name: "Ergonomic Gaming Mouse RGB", price: "Rs. 850", image: "https://picsum.photos/seed/3/300/300", desc: "High precision optical sensor with customizable RGB lighting." },
  { id: 4, name: "Mechanical Keyboard - Blue Switches", price: "Rs. 3,200", image: "https://picsum.photos/seed/4/600/600", desc: "Tactile blue switches for the ultimate typing and gaming experience." },
  { id: 5, name: "Portable Power Bank 20000mAh", price: "Rs. 2,100", image: "https://picsum.photos/seed/5/600/600", desc: "Fast charging power bank that can charge your phone up to 5 times." },
  { id: 6, name: "USB-C Fast Charging Cable 2m", price: "Rs. 450", image: "https://picsum.photos/seed/6/600/600", desc: "Durable braided cable supporting 60W fast charging." },
];

export default function ProductDetails() {
  const { isLoaded, userId } = useAuth();
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();

  useEffect(() => {
    if (isLoaded && !userId) router.push("/sign-in");
  }, [isLoaded, userId, router]);

  const product = DUMMY_PRODUCTS.find((p) => p.id === parseInt(id as string));

  if (!isLoaded || !product) {
    return <div className="p-20 text-center font-black uppercase italic">Scanning Inventory...</div>;
  }

  const handleAddToCart = () => {
    addToCart(product);
    router.push("/cart");
  };

  const handleBuyNow = () => {
    addToCart(product);
    router.push("/checkout");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb - Industrial Style */}
      <div className="bg-black text-white text-[10px] py-2 px-6 uppercase font-bold tracking-[0.2em]">
        Gear // Accessories // {product.name}
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-0 border-x-2 border-black min-h-screen">
        
        {/* LEFT COLUMN: Large Product Image */}
        <div className="lg:col-span-7 border-r-2 border-black bg-[#f4f4f4]">
          <div className="sticky top-0 h-fit">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: Technical Details & Actions */}
        <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between bg-white">
          <div className="space-y-8">
            <header>
              <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter leading-none mb-4 uppercase">
                {product.name}
              </h1>
              <div className="inline-block bg-red-600 text-white px-4 py-1 text-2xl font-black italic">
                {product.price}
              </div>
            </header>

            <div className="space-y-4 border-t-2 border-black pt-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500">Technical Specs</h3>
              <p className="text-lg leading-snug font-medium text-gray-800 uppercase">
                {product.desc}
              </p>
              <ul className="text-xs space-y-2 font-bold uppercase">
                <li className="flex gap-2 items-center">
                  <span className="w-2 h-2 bg-red-600"></span> Abrasion Resistant Material
                </li>
                <li className="flex gap-2 items-center">
                  <span className="w-2 h-2 bg-red-600"></span> Guaranteed for Life
                </li>
              </ul>
            </div>
          </div>

          {/* ACTION BUTTONS: Rugged Chrome Style */}
         <div className="mt-12 flex flex-col gap-4">
  <button 
    onClick={handleBuyNow}
    className="w-full bg-[#ffde00] text-black py-6 text-xl font-normal uppercase italic border-2 border-black hover:bg-white transition-colors shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
  >
    Buy it Now
  </button>
  
  <button 
    onClick={handleAddToCart}
    className="w-full border-2 border-black bg-white text-black py-6 text-xl font-normal uppercase italic hover:bg-[#ffde00] transition-all shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]"
  >
    Add to Cart
  </button>
</div>

          <div className="mt-8 text-[10px] font-bold uppercase tracking-tighter text-gray-400">
            Professional Grade // Field Tested // Built in Lahore
          </div>
        </div>
      </div>
    </div>
  );
}