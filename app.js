const express = require("express");

const app = express();

// Parse incoming JSON request bodies (e.g., ₦50,000 budget payloads)
app.use(express.json());

// Quick health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "SmartBudget API" });
});

module.exports = app;
