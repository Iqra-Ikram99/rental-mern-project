// backend/routes/rentalRequests.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const RentalRequest = require("../models/RentalRequest");
const Item = require("../models/Item");

// Create a rental request
router.post("/", auth, async (req, res) => {
  try {
    const { 
      itemId, itemName, itemOwner, startDate, endDate, 
      totalDays, totalAmount, message, renterName, renterEmail, renterPhone
    } = req.body;
    
    console.log("Creating rental request:", req.body);
    
    // Verify the item exists
    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }
    
    // Create the request
    const request = new RentalRequest({
      item: itemId,
      itemName: itemName,
      itemOwner: itemOwner,
      renter: req.user.userId,
      renterName: renterName,
      renterEmail: renterEmail,
      renterPhone: renterPhone,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      totalDays: totalDays,
      totalAmount: totalAmount,
      message: message || "",
      status: "pending"
    });
    
    await request.save();
    console.log("Rental request saved:", request._id);
    
    res.status(201).json({
      success: true,
      data: request,
      message: "Rental request sent successfully!"
    });
  } catch (error) {
    console.error("Error creating rental request:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get requests received by owner (items owned by current user)
router.get("/received", auth, async (req, res) => {
  try {
    const requests = await RentalRequest.find({ itemOwner: req.user.userId })
      .sort({ createdAt: -1 });
    
    console.log(`Found ${requests.length} requests for user ${req.user.userId}`);
    
    res.json({
      success: true,
      data: requests
    });
  } catch (error) {
    console.error("Error fetching received requests:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get requests sent by current user (as renter)
router.get("/sent", auth, async (req, res) => {
  try {
    const requests = await RentalRequest.find({ renter: req.user.userId })
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: requests
    });
  } catch (error) {
    console.error("Error fetching sent requests:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update request status (approve/reject)
router.put("/:id/status", auth, async (req, res) => {
  try {
    const { status } = req.body;
    const request = await RentalRequest.findById(req.params.id);
    
    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found"
      });
    }
    
    // Check if current user is the owner
    if (request.itemOwner.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized - You are not the owner of this item"
      });
    }
    
    request.status = status;
    request.respondedAt = new Date();
    await request.save();
    
    console.log(`Request ${request._id} updated to ${status}`);
    
    res.json({
      success: true,
      data: request,
      message: `Request ${status} successfully`
    });
  } catch (error) {
    console.error("Error updating request:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Delete request (cancel)
router.delete("/:id", auth, async (req, res) => {
  try {
    const request = await RentalRequest.findById(req.params.id);
    
    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found"
      });
    }
    
    // Check if user is either owner or renter
    if (request.itemOwner.toString() !== req.user.userId && 
        request.renter.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized"
      });
    }
    
    await request.deleteOne();
    
    res.json({
      success: true,
      message: "Request cancelled"
    });
  } catch (error) {
    console.error("Error deleting request:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;