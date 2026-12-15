
import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Connect MongoDB
await connectDB();

// Test API route
app.get("/", (req, res) => {
  res.send("PCO Shop Management Backend is Running!");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
