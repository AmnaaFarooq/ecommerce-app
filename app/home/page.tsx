import ProductCard from "@/components/ProductCard";

const DUMMY_PRODUCTS = [
  { id: 1, name: "Wireless Bluetooth Headphones - High Bass", price: "Rs. 1,250", image: "https://picsum.photos/seed/1/600/600" },
  { id: 2, name: "Smart Watch Series 9 with Health Tracker", price: "Rs. 4,500", image: "https://picsum.photos/seed/2/600/600" },
  { id: 3, name: "Ergonomic Gaming Mouse RGB", price: "Rs. 850", image: "https://picsum.photos/seed/3/600/600" },
  { id: 4, name: "Mechanical Keyboard - Blue Switches", price: "Rs. 3,200", image: "https://picsum.photos/seed/4/600/600" },
  { id: 5, name: "Portable Power Bank 20000mAh", price: "Rs. 2,100", image: "https://picsum.photos/seed/5/600/600" },
  { id: 6, name: "USB-C Fast Charging Cable 2m", price: "Rs. 450", image: "https://picsum.photos/seed/6/600/600" },
];

export default function HomePage() {
  return (
    <div className="bg-[#f4f4f4] min-h-screen pb-20">
      {/* 1. HERO SECTION: Bold, Gritty, Urban */}
      <section className="relative h-[80vh] w-full bg-black flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1557683311-eac922347aa1?q=80&w=2029" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale"
          alt="Chrome Style Banner"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-8xl text-white font-black italic mb-4 tracking-tighter">
            BUILT FOR THE GRIND
          </h1>
          <p className="text-white text-lg md:text-xl mb-8 max-w-2xl mx-auto uppercase tracking-widest font-light">
            Professional Grade Gear // Made for the City
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="chrome-btn-primary bg-red-600 border-none">Shop New Arrivals</button>
            <button className="chrome-btn-primary">View Best Sellers</button>
          </div>
        </div>
      </section>

      {/* 2. SUB-NAV / CATEGORIES */}
      <div className="bg-black text-white py-4 overflow-x-auto whitespace-nowrap px-6 border-b-2 border-red-600">
        <div className="max-w-7xl mx-auto flex gap-8 text-xs font-bold uppercase tracking-widest">
          <span className="cursor-pointer hover:text-red-500">All Gear</span>
          <span className="cursor-pointer hover:text-red-500">Bags</span>
          <span className="cursor-pointer hover:text-red-500">Footwear</span>
          <span className="cursor-pointer hover:text-red-500">Apparel</span>
          <span className="cursor-pointer hover:text-red-500">Accessories</span>
        </div>
      </div>

      {/* 3. PRODUCT GRID */}
      <div className="max-w-7xl mx-auto p-6 md:p-12">
        <header className="flex justify-between items-end mb-10 border-b-4 border-black pb-4">
          <h2 className="text-4xl font-black italic tracking-tighter">Current Drop</h2>
          <span className="text-sm font-bold uppercase underline underline-offset-8 cursor-pointer">Shop All</span>
        </header>

        {/* Note: Chrome uses larger cards than Daraz. Switching to md:4 lg:4 for more impact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {DUMMY_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* 4. CALL TO ACTION SECTION */}
      <section className="max-w-7xl mx-auto px-6 mt-12">
        <div className="bg-black text-white p-12 flex flex-col md:flex-row items-center justify-between gap-8 border-l-12 border-red-600">
          <div>
            <h2 className="text-3xl mb-2">Join the Crew</h2>
            <p className="text-gray-400">Sign up for first access to limited drops and events.</p>
          </div>
          <div className="flex w-full md:w-auto gap-0">
            <input 
              type="email" 
              placeholder="ENTER EMAIL" 
              className="bg-transparent border-2 border-white px-4 py-3 w-full md:w-64 outline-none focus:border-red-600 transition-colors"
            />
            <button className="bg-white text-black px-6 font-bold hover:bg-red-600 hover:text-white transition-colors">
              JOIN
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}