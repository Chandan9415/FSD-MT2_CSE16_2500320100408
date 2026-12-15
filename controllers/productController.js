const Product = require("../models/product");
const mongoose = require("mongoose");

// 1. CREATE PRODUCT
exports.createProduct = async (req, res) => {
    try {
        const { productName, category, price, stock, description } = req.body;

        if (!productName || !category || price === undefined || stock === undefined) {
            return res.status(400).json({
                message: "All required fields must be provided"
            });
        }

        const product = await Product.create({
            productName,
            category,
            price,
            stock,
            description
        });

        res.status(201).json({
            message: "Product added successfully",
            data: product
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


// 2. GET ALL PRODUCTS
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            count: products.length,
            data: products
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// 3. GET PRODUCT BY ID
exports.getProductById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid product ID" });
        }

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// 4. UPDATE PRODUCT
exports.updateProduct = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid product ID" });
        }

        const allowedFields = [
            "productName",
            "category",
            "price",
            "stock",
            "description"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            data: product
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


// 5. DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid product ID" });
        }

        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};