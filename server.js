require("dotenv").config();
const express = require("express");

const authRoutes = require("./routes/auth");
const protectedRoutes = require("./routes/protected");
const orderRoutes = require("./routes/orders");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api", protectedRoutes);
app.use("/api", orderRoutes);

// Health check
app.get("/health", (req, res) => res.json({ status: "ok" }));

// Only start server if run directly (not when required)
if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  app.listen(port, () => {
    console.log(`Server running on http://127.0.0.1:${port}`);
  });
}

// Export app for testing / inspection
module.exports = app;

