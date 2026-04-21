"use client";

import toast from "react-hot-toast";
import { createCheckoutSession } from "@/app/actions/stripe"; // Import Stripe Action
import { useCart } from "@/context/CartContext";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { saveOrder } from "@/app/actions/order";

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const { isLoaded, userId } = useAuth();
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    address: "",
  });
  const [isDeploying, setIsDeploying] = useState(false);

  useEffect(() => {
    if (isLoaded && !userId) router.push("/sign-in");
  }, [isLoaded, userId, router]);

  const handleConfirmDeployment = async () => {
    // 1. Validation with Custom Toast
    if (!formData.fullName || !formData.phone || !formData.address) {
      toast.error("INCOMPLETE Details. PLEASE FILL ALL FIELDS.", {
        style: {
          borderRadius: "0px",
          border: "2px solid black",
          background: "#000",
          color: "#fff",
          fontSize: "12px",
          fontWeight: "normal", // Matching your non-bold preference
        },
      });
      return;
    }

    setIsDeploying(true);
    const loadingToast = toast.loading("Your order is being confirmed...");

    const orderData = {
      userId,
      customer: formData,
      items: cart,
      subtotal: totalPrice,
      deliveryFee: 150,
      grandTotal: totalPrice + 150,
    };

    const response = await saveOrder(orderData);

    if (response.success) {
      // 2. Success Toast (Yellow Theme)
      toast.success(`ORDER SUCCESSFUL. ID: ${response.orderId}`, {
        id: loadingToast,
        style: {
          borderRadius: "0px",
          border: "2px solid black",
          background: "#ffde00",
          color: "#000",
          fontSize: "12px",
        },
      });
      
      clearCart();
      // Slight delay so they can see the success toast
      setTimeout(() => router.push("/home"), 2000);
    } else {
      // 3. Error Toast
      toast.error("CHECKOUT FAILED. CHECK CONNECTION.", {
        id: loadingToast,
        style: {
          borderRadius: "0px",
          border: "2px solid black",
          background: "#000",
          color: "#fff",
          fontSize: "12px",
        },
      });
    }
    
    setIsDeploying(false);
    try {
      // 2. Call Stripe Action
      const response = await createCheckoutSession(cart, formData);

      if (response.url) {
        // 3. Redirect to Stripe
        toast.success("REDIRECITING TO ENCRYPTED GATEWAY...", { id: loadingToast });
        window.location.href = response.url;
      } else {
        throw new Error(response.error || "Gateway Failure");
      }
    } catch (err) {
      toast.error("GATEWAY OFFLINE. TRY AGAIN.", { 
        id: loadingToast,
        style: { borderRadius: "0px", border: "2px solid black", background: "#000", color: "#fff" }
      });
      setIsDeploying(false);
    }
  
  };

  if (!isLoaded) return <div className="p-20 text-center font-normal uppercase tracking-widest">Securing Connection...</div>;

  if (cart.length === 0) {
    return (
      <div className="p-20 text-center">
        <h1 className="text-4xl font-normal italic uppercase">Order Manifest Empty</h1>
        <button onClick={() => router.push("/home")} className="mt-8 border-2 border-black px-8 py-4 uppercase font-normal hover:bg-[#ffde00] transition-all">
          Returning to Home Page 
        </button>
      </div>
    );
  }

  const deliveryFee = 150;
  const grandTotal = totalPrice + deliveryFee;

  return (
    <div className="min-h-screen bg-[#f4f4f4] py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left side: Information Input */}
        <div className="lg:col-span-7 space-y-10">
          <section>
            <h2 className="text-3xl font-normal italic uppercase tracking-tighter mb-6 border-l-8 border-black pl-4">
             Shipment Address
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-8 border-2 border-black">
              <input 
                type="text" 
                placeholder="FULL NAME" 
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                className="border-2 border-gray-200 p-4 font-normal uppercase text-xs focus:border-black outline-none transition-all" 
              />
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                value={formData.email}
                 onChange={(e) => setFormData({...formData, email: e.target.value})}
                 className="border-2 border-gray-200 p-4 font-normal uppercase text-xs focus:border-black outline-none transition-all col-span-full" 
/>
              <input 
                type="text" 
                placeholder="PHONE NUMBER" 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="border-2 border-gray-200 p-4 font-normal uppercase text-xs focus:border-black outline-none transition-all" 
              />
              <input 
                type="text" 
                placeholder="CITY" 
                value={formData.city}
                onChange={(e) => setFormData({...formData, city: e.target.value})}
                className="border-2 border-gray-200 p-4 font-normal uppercase text-xs focus:border-black outline-none transition-all" 
              />
              <input 
                type="text" 
                placeholder="STREET ADDRESS" 
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                className="border-2 border-gray-200 p-4 font-normal uppercase text-xs focus:border-black outline-none transition-all col-span-full" 
              />
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-normal italic uppercase tracking-tighter mb-6 border-l-8 border-black pl-4">
              Order Review
            </h2>
            <div className="bg-white border-2 border-black">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center p-4 border-b last:border-0 border-gray-100">
                  <div className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 border border-black grayscale" />
                    <div>
                      <p className="font-normal uppercase text-xs leading-tight">{item.name}</p>
                      <p className="text-[10px] font-normal text-gray-500 italic">QTY: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-normal italic">{item.price}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right side: Summary Column */}
        <div className="lg:col-span-5 h-fit sticky top-12">
          <div className="bg-black text-white p-8 border-b-8 border-[#ffde00] shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)]">
            <h2 className="text-2xl font-normal italic uppercase tracking-widest mb-8 text-center border-b border-gray-800 pb-4">Final Summary</h2>
            
            <div className="space-y-4 text-sm font-normal uppercase tracking-widest border-b border-gray-800 pb-6 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-500">Order Total:</span>
                <span>Rs. {totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">SHIPPING:</span>
                <span>Rs. {deliveryFee}</span>
              </div>
            </div>

            <div className="flex justify-between items-end mb-8">
              <span className="text-xs font-normal uppercase text-[#ffde00]">Total Due:</span>
              <span className="text-5xl font-normal italic tracking-tighter">
                Rs. {grandTotal.toLocaleString()}
              </span>
            </div>

            <button 
              onClick={handleConfirmDeployment}
              disabled={isDeploying}
              className="w-full bg-[#ffde00] text-black py-6 text-2xl font-normal uppercase italic border-2 border-black hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isDeploying ? "TRANSMITTING..." : "Confirm Order"}
            </button>
            
            <p className="mt-6 text-[9px] text-center text-gray-500 font-normal uppercase tracking-[0.2em]">
              By confirming, you agree to our urban operational terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}