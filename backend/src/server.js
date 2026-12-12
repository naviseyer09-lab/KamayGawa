require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { pool, testConnection } = require("./config/database");

const authRoutes = require("./routes/authRoutes");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:8443",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API ROUTES
app.use("/api/auth", authRoutes);

// HEALTH CHECK
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.status(200).json({
      success: true,
      message: "KamayGawa Backend is Running!",
      database: "Connected",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Database Connection Error",
    });
  }
});

// START SERVER
const startServer = async () => {
  try {
    await testConnection();

    app.listen(PORT, () => {
      console.log("----------------------------------");
      console.log("KamayGawa Backend Started!");
      console.log(`Server: http://localhost:${PORT}`);
      console.log(`API: http://localhost:${PORT}/api`);
      console.log("----------------------------------");
    });

  } catch (error) {
    console.error("Unable to start backend:", error.message);
    process.exit(1);
  }
};

startServer();