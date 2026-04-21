"use server";

import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function createCheckoutSession(cartItems: any[], customerInfo: any) {
  try {
    const lineItems = cartItems.map((item) => ({
      price_data: {
        currency: "pkr",
        product_data: {
          name: item.name,
          images: [item.image.startsWith('http') ? item.image : `${process.env.NEXT_PUBLIC_BASE_URL}${item.image}`],
        },
        // Stripe expects amounts in the smallest currency unit (cents/paisa)
        unit_amount: parseInt(item.price.replace(/[^0-9]/g, "")) * 100, 
      },
      quantity: item.quantity,
    }));

    // Add Shipping Fee as a line item
  
lineItems.push({
  price_data: {
    currency: "pkr",
    product_data: { 
      name: "Logistics & Deployment Fee",
      images: [], // Added this line to fix the Type Error
    },
    unit_amount: 150 * 100,
  },
  quantity: 1,
});

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout`,
      customer_email: customerInfo.email,
      metadata: {
        fullName: customerInfo.fullName,
        address: customerInfo.address,
        phone: customerInfo.phone
      },
    });

    return { url: session.url };
  } catch (error: any) {
    console.error("Stripe Error:", error);
    return { error: error.message };
  }
}