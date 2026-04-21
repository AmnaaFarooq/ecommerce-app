import { NextResponse } from "next/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import clientPromise from "@/lib/db";
import nodemailer from "nodemailer";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get("Stripe-Signature") as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    console.error(`Webhook Signature Verification Failed: ${err.message}`);
    return new NextResponse("Webhook Error", { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    // This data comes directly from the metadata you set in stripe.ts
    const orderData = {
      orderId: session.id,
      customerEmail: session.customer_details?.email,
      customerName: session.metadata?.fullName,
      shippingAddress: session.metadata?.address,
      contact: session.metadata?.phone,
      totalAmount: session.amount_total ? session.amount_total / 100 : 0,
      paymentStatus: "paid",
      dispatched: false,
      createdAt: new Date(),
    };

    try {
      // 1. Save to Database
      const client = await clientPromise;
      const db = client.db("ecommerce_store");
      await db.collection("orders").insertOne(orderData);

      // 2. Send Industrial Style Email
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_PASS,
        },
      });

      await transporter.sendMail({
        from: `"CHROME HQ" <${process.env.GMAIL_USER}>`,
        to: orderData.customerEmail!,
        subject: `ORDER VERIFIED // ID: ${session.id.slice(-8).toUpperCase()}`,
        html: `
          <div style="font-family: monospace; border: 4px solid black; padding: 20px; background: #f4f4f4;">
            <h2 style="text-transform: uppercase; font-style: italic; background: #ffde00; display: inline-block; padding: 5px 10px;">Payment Confirmed</h2>
            <p><b>RECIPIENT:</b> ${orderData.customerName}</p>
            <p><b>DESTINATION:</b> ${orderData.shippingAddress}</p>
            <p><b>TOTAL COLLECTED:</b> Rs. ${orderData.totalAmount}</p>
            <hr style="border: 1px dashed black;" />
            <p style="font-size: 10px;">SYSTEM STATUS: DEPLOYMENT IN PROGRESS</p>
          </div>
        `,
      });
    } catch (dbError) {
      console.error("Database/Email Webhook Failure:", dbError);
    }
  }

  return new NextResponse("Event Handled", { status: 200 });
}