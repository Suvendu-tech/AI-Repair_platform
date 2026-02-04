const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");

// Load environment variables
dotenv.config();

// Connect MongoDB
connectDB();

// Initialize express app
const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json()); // Accept JSON data

// ✅ Static folder for uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ Import Routes
const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
// const technicianRoutes = require("./routes/technicianRoutes"); // add later

// ✅ Use Routes
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
// app.use("/api/technicians", technicianRoutes); // later

// ✅ Test Route
app.get("/", (req, res) => {
  res.send("API is running successfully 🚀");
});

// ✅ Server Port
const PORT = process.env.PORT || 5000;

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
