import dotenv from "dotenv";
import path from "path";

// ✅ Load .env explicitly (important for dist/)
dotenv.config({ path: path.resolve(__dirname, "../.env") });
console.log(
  "🔑 Stripe Key in payments.ts:",
  process.env.STRIPE_SECRET_KEY ? "✅ Found" : "❌ Missing"
);

import { Router, Request, Response } from "express";
import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("❌ STRIPE_SECRET_KEY is missing in .env");
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-09-30.clover",
});

const router = Router();

// ✅ Example: Create PaymentIntent
router.post("/create-payment-intent", async (req: Request, res: Response) => {
  try {
    const { amount, currency } = req.body;

    if (!amount || !currency) {
      return res.status(400).json({ error: "Amount and currency are required" });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error: any) {
    console.error("Stripe error:", error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
