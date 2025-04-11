const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const db = require("./config/db");

// Import routes
const assetRoutes = require("./routes/assetRoutes");
const authRoutes = require("./routes/authRoutes");
const bulkUploadRoutes = require("./routes/bulkUploadRoutes");

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// API Routes
app.use("/api/assets", assetRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/bulk-upload", bulkUploadRoutes);

// Test Database Connection
db.authenticate()
    .then(() => console.log("Database connected..."))
    .catch((err) => console.error("Database connection error:", err));

module.exports = app;
