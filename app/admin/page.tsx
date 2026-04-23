// @ts-ignore
import { clerkClient } from "@clerk/nextjs/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export default async function AdminDashboard() {
  // @ts-ignore
  const client = await clerkClient();
  
  // Fetching live data from APIs
  const { data: users } = await client.users.getUserList({ limit: 10 });
  const { data: payments } = await stripe.paymentIntents.list({ limit: 10 });

  return (
    <div className="min-h-screen bg-[#f0f0f0] p-6 font-mono text-black">
      <header className="border-4 border-black bg-[#ffde00] p-4 mb-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <h1 className="text-3xl font-black italic uppercase tracking-tighter">
          Terminal // Administrative Access
        </h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="text-xl font-bold uppercase mb-4 border-b-2 border-black pb-2">[01] User Registry</h2>
          <div className="space-y-4">
            {users.map((user: any) => (
              <div key={user.id} className="border-2 border-gray-200 p-3">
                <p className="font-bold">{user.emailAddresses[0].emailAddress}</p>
                <p className="text-[10px] text-gray-400">{user.id}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="text-xl font-bold uppercase mb-4 border-b-2 border-black pb-2">[02] Payment Ledger</h2>
          <div className="space-y-4">
            {payments.map((pay: any) => (
              <div key={pay.id} className="border-2 border-gray-200 p-3">
                <p className="font-black">Rs. {pay.amount / 100}</p>
                <p className="text-[10px] uppercase bg-green-400 inline-block px-1 border border-black">{pay.status}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
