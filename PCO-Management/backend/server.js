
// Import Express package
import express from "express";

// Create Express application
const app = express();

// Define server port
const PORT = 5000;

// Middleware to read JSON data
app.use(express.json());

// First API route
app.get("/", (req, res) => {
  res.send("PCO Shop Management Backend is Running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
