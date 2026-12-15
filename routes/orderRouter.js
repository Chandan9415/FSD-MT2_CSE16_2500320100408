
const express = require("express");
const router = express.Router();

const {
    placeOrder,
    getAllOrders,
    getOrderById,
    getUserOrders,
    updateOrderStatus
} = require("../controllers/orderController");

// Place a new order
router.post("/", placeOrder);

// Get all orders
router.get("/", getAllOrders);

// Get orders of a particular user
router.get("/user/:userId", getUserOrders);

// Get order by ID
router.get("/:id", getOrderById);

// Update order status
router.patch("/:id/status", updateOrderStatus);

module.exports = router;