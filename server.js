
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

app.use(express.json());

connectDB();

app.get("/", (req, res) => {
    res.send("E-Commerce Management API is Running");
});

// Module 1: Product Management
app.use("/api/products", productRoutes);

// Module 2: Shopping Cart Management
app.use("/api/cart", cartRoutes);

// Module 3: Order Management
app.use("/api/orders", orderRoutes);

const PORT = process.env.PORT || 3005;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});