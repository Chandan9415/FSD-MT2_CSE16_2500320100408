const express = require("express");

const router = express.Router();

const {
    addToCart,
    getCart,
    updateCartItem,
    removeCartItem,
    clearCart
} = require("../controllers/cartController");

// Add product
router.post("/", addToCart);

// View cart
router.get("/:userId", getCart);

// Update quantity
router.put("/:userId/:productId", updateCartItem);

// Remove one product
router.delete("/:userId/:productId", removeCartItem);

// Clear complete cart
router.delete("/:userId", clearCart);

module.exports = router;