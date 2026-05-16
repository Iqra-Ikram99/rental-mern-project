// backend/routes/cart.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Cart = require("../models/Cart");

// Get cart
router.get("/", auth, async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user.userId });
    
    if (!cart) {
      // Create empty cart for user if doesn't exist
      cart = new Cart({
        userId: req.user.userId,
        items: [],
        totalItems: 0,
        totalPrice: 0
      });
      await cart.save();
    }
    
    res.json({ success: true, data: cart });
  } catch (error) {
    console.error("Error fetching cart:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Add to cart
router.post("/", auth, async (req, res) => {
  try {
    const { itemId, name, category, price, location, image, quantity } = req.body;
    
    let cart = await Cart.findOne({ userId: req.user.userId });
    
    if (!cart) {
      cart = new Cart({
        userId: req.user.userId,
        items: [],
        totalItems: 0,
        totalPrice: 0
      });
    }
    
    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.itemId.toString() === itemId
    );
    
    if (existingItemIndex > -1) {
      // Update quantity if item exists
      cart.items[existingItemIndex].quantity += (quantity || 1);
    } else {
      // Add new item
      cart.items.push({
        itemId,
        name,
        category,
        price,
        location,
        image,
        quantity: quantity || 1
      });
    }
    
    // Update totals
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cart.updatedAt = Date.now();
    
    await cart.save();
    
    res.json({ success: true, data: cart });
  } catch (error) {
    console.error("Error adding to cart:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Update cart item quantity
router.put("/:itemId", auth, async (req, res) => {
  try {
    const { quantity } = req.body;
    
    let cart = await Cart.findOne({ userId: req.user.userId });
    
    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }
    
    const itemIndex = cart.items.findIndex(
      item => item.itemId.toString() === req.params.itemId
    );
    
    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: "Item not found in cart" });
    }
    
    cart.items[itemIndex].quantity = quantity;
    
    // Update totals
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cart.updatedAt = Date.now();
    
    await cart.save();
    
    res.json({ success: true, data: cart });
  } catch (error) {
    console.error("Error updating cart:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Remove from cart
router.delete("/:itemId", auth, async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user.userId });
    
    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }
    
    cart.items = cart.items.filter(
      item => item.itemId.toString() !== req.params.itemId
    );
    
    // Update totals
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cart.updatedAt = Date.now();
    
    await cart.save();
    
    res.json({ success: true, data: cart });
  } catch (error) {
    console.error("Error removing from cart:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Clear cart
router.delete("/", auth, async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user.userId });
    
    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }
    
    cart.items = [];
    cart.totalItems = 0;
    cart.totalPrice = 0;
    cart.updatedAt = Date.now();
    
    await cart.save();
    
    res.json({ success: true, message: "Cart cleared" });
  } catch (error) {
    console.error("Error clearing cart:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;