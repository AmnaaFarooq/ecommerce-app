"use server";

import clientPromise from "@/lib/db";
import nodemailer from "nodemailer";

export async function saveOrder(orderData: any) {
  try {
    const client = await clientPromise;
    const db = client.db("ecommerce_store");
    
    // 1. Save to MongoDB
    const result = await db.collection("orders").insertOne({
      ...orderData,
      status: "deployed",
      createdAt: new Date(),
    });

    const orderId = result.insertedId.toString();

    // 2. Setup Nodemailer Transporter
    const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // Use SSL
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

    // 3. Craft the Industrial-Style Email
    const mailOptions = {
      from: `"CHROME INDUSTRIES" <${process.env.GMAIL_USER}>`,
      to: orderData.customer.email || orderData.customer.phone, // Ensure you capture email in your form!
      subject: `ORDER CONFIRMATION // ID: ${orderId}`,
      html: `
        <div style="font-family: Arial, sans-serif; border: 10px solid black; padding: 20px; max-width: 600px;">
          <h1 style="text-transform: uppercase; font-style: italic;">Manifest Confirmed</h1>
          <p style="letter-spacing: 2px; color: #666;">ORDER ID: ${orderId}</p>
          <hr style="border: 1px solid #eee;" />
          <p><strong>RECIPIENT:</strong> ${orderData.customer.fullName}</p>
          <p><strong>DESTINATION:</strong> ${orderData.customer.address}, ${orderData.customer.city}</p>
          <hr style="border: 1px solid #eee;" />
          <h3>KIT SUMMARY:</h3>
          <ul style="list-style: none; padding: 0;">
            ${orderData.items.map((item: any) => `<li>- ${item.name} (x${item.quantity})</li>`).join("")}
          </ul>
          <div style="background: #ffde00; padding: 10px; margin-top: 20px; font-weight: bold; text-align: center;">
            TOTAL COLLECTED: Rs. ${orderData.grandTotal.toLocaleString()}
          </div>
          <p style="font-size: 10px; color: #888; margin-top: 30px; text-transform: uppercase;">
            Built for urban operation. Guaranteed for life.
          </p>
        </div>
      `,
    };

    // 4. Send the Email
    await transporter.sendMail(mailOptions);

    return { 
      success: true, 
      orderId 
    };
  } 
  catch (error) {
    console.error("Critical Failure:", error);
    return { success: false, message: "System Error" };
  }
}