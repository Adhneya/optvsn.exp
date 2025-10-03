import dotenv from "dotenv";
import path from "path";

// ✅ Always load .env relative to compiled dist/ folder
dotenv.config({ path: path.resolve(__dirname, "../.env") });
console.log(
  "Stripe Key Loaded?",
  process.env.STRIPE_SECRET_KEY ? "✅ Yes" : "❌ No"
);

import express, { Request, Response } from "express";
import cors from "cors";
import paymentRoutes from "./routes/payments";

const app = express();

// ----------------------
// Middleware
// ----------------------
app.use(cors());
app.use(express.json());

// ----------------------
// Health check route
// ----------------------
app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Backend is running 🚀" });
});

// ----------------------
// Payments routes
// ----------------------
app.use("/api/payments", paymentRoutes);

// ----------------------
// Start server
// ----------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
