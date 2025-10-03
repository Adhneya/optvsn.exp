"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
// ✅ Load .env explicitly (important for dist/)
dotenv_1.default.config({ path: path_1.default.resolve(__dirname, "../.env") });
console.log("🔑 Stripe Key in payments.ts:", process.env.STRIPE_SECRET_KEY ? "✅ Found" : "❌ Missing");
const express_1 = require("express");
const stripe_1 = __importDefault(require("stripe"));
if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("❌ STRIPE_SECRET_KEY is missing in .env");
}
const stripe = new stripe_1.default(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2025-09-30.clover",
});
const router = (0, express_1.Router)();
// ✅ Example: Create PaymentIntent
router.post("/create-payment-intent", async (req, res) => {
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
    }
    catch (error) {
        console.error("Stripe error:", error);
        res.status(500).json({ error: error.message });
    }
});
exports.default = router;
