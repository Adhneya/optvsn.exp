"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
// ✅ Always load .env relative to compiled dist/ folder
dotenv_1.default.config({ path: path_1.default.resolve(__dirname, "../.env") });
console.log("Stripe Key Loaded?", process.env.STRIPE_SECRET_KEY ? "✅ Yes" : "❌ No");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const payments_1 = __importDefault(require("./routes/payments"));
const app = (0, express_1.default)();
// ----------------------
// Middleware
// ----------------------
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// ----------------------
// Health check route
// ----------------------
app.get("/", (req, res) => {
    res.json({ message: "Backend is running 🚀" });
});
// ----------------------
// Payments routes
// ----------------------
app.use("/api/payments", payments_1.default);
// ----------------------
// Start server
// ----------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
