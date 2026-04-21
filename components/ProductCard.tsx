import Link from "next/link";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}

export default function ProductCard({ product }: { product: any }) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="bg-white border-2 border-black group cursor-pointer h-full transition-all hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
        <div className="relative aspect-4/5 overflow-hidden bg-gray-200">
          <img 
            src={product.image} 
            alt={product.name} 
            className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute top-2 left-2 bg-black text-white text-[10px] px-2 py-1 uppercase font-bold">
            New Arrival
          </div>
        </div>
        <div className="p-4 border-t-2 border-black">
          <h3 className="text-sm font-bold leading-tight h-10">{product.name}</h3>
          <div className="flex justify-between items-end mt-4">
            <p className="font-black text-xl italic">{product.price}</p>
            <span className="text-xs font-bold uppercase underline decoration-2 underline-offset-4">View Detail</span>
          </div>
        </div>
      </div>
    </Link>
  );
}