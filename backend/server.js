const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const { mongoURI } = require("./config");

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Connect MongoDB
mongoose.connect(mongoURI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// Routes
app.use("/auth", require("./routes/authRoutes"));
app.use("/file", require("./routes/fileRoutes"));

// Serve uploads statically (optional)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
