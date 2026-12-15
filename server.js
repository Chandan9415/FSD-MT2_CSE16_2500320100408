require("dotenv").config();

const express = require("express");

const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");

const app = express();

// Middleware
app.use(express.json());

// Database connection
connectDB();

// Home route
app.get("/", (req, res) => {
    res.send("E-Commerce Management API is Running");
});

// Product routes
app.use("/api/products", productRoutes);

// Start server
const PORT = process.env.PORT || 3005;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});