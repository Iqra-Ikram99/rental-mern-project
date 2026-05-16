// backend/routes/orders.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Order = require("../models/Order");

// Create order
router.post("/", auth, async (req, res) => {
  try {
    const order = new Order({
      user: req.user.userId,
      items: req.body.items,
      totalAmount: req.body.totalAmount,
      totalDays: req.body.totalDays,
      paymentMethod: req.body.paymentMethod,
      paymentStatus: req.body.paymentStatus,
      transactionId: req.body.transactionId,
      status: req.body.status
    });
    
    await order.save();
    
    res.status(201).json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get user orders
router.get("/user", auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.userId }).sort({ createdAt: -1 });
    res.json({
      success: true,
      data: orders
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get single order
router.get("/:id", auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }
    
    // Check if order belongs to user
    if (order.user.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized"
      });
    }
    
    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error("Error fetching order:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;