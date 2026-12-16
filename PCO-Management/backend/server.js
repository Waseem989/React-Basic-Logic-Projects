
import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js";

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Debug incoming request body
app.use((req, res, next) => {
  console.log("Request Body:", req.body);
  next();
});

app.use("/api/auth", authRoutes);

// Connect MongoDB
await connectDB();

// Test API route
app.get("/", (req, res) => {
  res.send("PCO Shop Management Backend is Running!");
});

// Start server
const PORT = process.env.PORT || 5000;

app.post("/test-body", (req, res) => {
  console.log("BODY:", req.body);
  console.log("CONTENT TYPE:", req.headers["content-type"]);

  res.status(200).json({
    message: "JSON received successfully",
    bodyReceived: req.body ?? null,
    contentType: req.headers["content-type"] ?? null,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
