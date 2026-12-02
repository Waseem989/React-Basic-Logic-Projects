const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.send("Todo API is running!");
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});