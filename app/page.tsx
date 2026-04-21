import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function RootPage() {
  // 1. Auth Check (Server Side)
  const { userId } = await auth(); 

  if (!userId) {
    redirect("/sign-in");
  }

  // 2. Render UI (If Authenticated)
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 bg-[#f4f4f4]">
      {/* Chrome Industries Styled Container */}
      <div className="bg-white p-10 rounded-none border-2 border-black max-w-lg shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        
        {/* Header: Italicized, Uppercase, Non-bold */}
        <h1 className="text-4xl font-normal italic uppercase tracking-tighter text-black mb-4">
          Authentication // Success
        </h1>
        
        {/* Subtext: Technical feel */}
        <p className="text-[10px] font-normal text-gray-500 mb-10 uppercase tracking-[0.2em] leading-relaxed">
          User identity verified. Operational dashboard active. <br /> 
          Ready for gear deployment.
        </p>
        
        {/* Button: Yellow -> White, Normal weight, Sharp edges */}
        <Link 
          href="/home" 
          className="inline-block bg-[#ffde00] text-black border-2 border-black px-10 py-4 font-normal uppercase italic hover:bg-white transition-all duration-200 tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none"
        >
          Enter Shop
        </Link>
        
        {/* Industrial Details */}
        <div className="mt-8 pt-6 border-t border-gray-100 flex justify-center gap-4">
          <span className="text-[10px] font-normal text-gray-400 uppercase tracking-widest">Grade: Professional</span>
          <span className="text-[10px] font-normal text-gray-400 uppercase tracking-widest">//</span>
          <span className="text-[10px] font-normal text-gray-400 uppercase tracking-widest">Built to Last</span>
        </div>
      </div>
    </div>
  );
}