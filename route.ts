import { NextResponse } from "next/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import clientPromise from "@/lib/db";
import nodemailer from "nodemailer";

// Move this OUTSIDE the POST function to stay within Vercel's 10s limit
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

export async function POST(req: Request) {
  const body = await req.text();
  const headerList = headers();
  // Safe check for Next.js 14 vs 15 headers
  const signature = (headerList instanceof Promise ? await headerList : headerList).get("stripe-signature") as string;

  let event: Stripe.Event;

  try {
    event = Stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err: any) {
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    const orderData = {
      orderId: session.id,
      customerEmail: session.customer_details?.email,
      customerName: session.metadata?.fullName || "Valued Customer",
      shippingAddress: session.metadata?.address || "No Address Provided",
      contact: session.metadata?.phone || "No Phone",
      totalAmount: session.amount_total ? session.amount_total / 100 : 0,
      paymentStatus: "paid",
      createdAt: new Date(),
    };

    try {
      // 1. Connect to DB
      const client = await clientPromise;
      const db = client.db("ecommerce_store");
      
      // 2. Perform DB insert and Email in parallel to save time
      await Promise.all([
        db.collection("orders").insertOne(orderData),
        orderData.customerEmail ? transporter.sendMail({
          from: `"CHROME HQ" <${process.env.GMAIL_USER}>`,
          to: orderData.customerEmail,
          subject: `ORDER VERIFIED // ID: ${session.id.slice(-8).toUpperCase()}`,
          html: `...your html...`,
        }) : Promise.resolve()
      ]);

      console.log("✅ Database updated and Email dispatched");
    } catch (dbError) {
      console.error("❌ Internal Logic Failure:", dbError);
      // Even if it fails, we return 200 so Stripe stops retrying, 
      // but we log the error in Vercel to see it.
    }
  }

  return new NextResponse("Success", { status: 200 });
}