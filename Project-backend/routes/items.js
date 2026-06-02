const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Item = require("../models/Item");

// Get all items (with filtering) - Shows ALL items from ALL users
router.get("/", async (req, res) => {
  try {
    let query = {};
    
    // Search by term
    if (req.query.search && req.query.search.trim() !== '') {
      query.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } },
        { category: { $regex: req.query.search, $options: 'i' } }
      ];
    }
    
    // Filter by category
    if (req.query.category && req.query.category !== 'All') {
      query.category = req.query.category;
    }
    
    // Filter by city (extract city from location)
    if (req.query.city && req.query.city !== 'All') {
      query.location = { $regex: req.query.city, $options: 'i' };
    }
    
    console.log('🔍 Search query:', req.query.search);
    console.log('🔍 MongoDB query:', JSON.stringify(query));
    
    // Get ALL items (no user filter)
    const items = await Item.find(query).sort({ createdAt: -1 });
    console.log(`✅ Found ${items.length} items`);
    
    res.json({ success: true, data: items });
  } catch (error) {
    console.error("Error fetching items:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Get user's own items (for dashboard)
router.get("/user/my-items", auth, async (req, res) => {
  try {
    const items = await Item.find({ owner: req.user.userId }).sort({ createdAt: -1 });
    console.log(`✅ Found ${items.length} items for user ${req.user.userId}`);
    res.json({ success: true, data: items });
  } catch (error) {
    console.error("Error fetching user items:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Get single item
router.get("/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }
    res.json({ success: true, data: item });
  } catch (error) {
    console.error("Error fetching item:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Create item
router.post("/", auth, async (req, res) => {
  try {
    console.log("📝 Received item data:", req.body);
    console.log("👤 User ID:", req.user.userId);
    
    // Extract city from location if not provided separately
    const locationCity = req.body.location ? req.body.location.split(',')[0].trim() : '';
    
    const item = new Item({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      location: req.body.location,
      city: req.body.city || locationCity,  // Add city field
      image: req.body.image,
      condition: req.body.condition,
      availableFrom: req.body.availableFrom,
      availableTo: req.body.availableTo,
      securityDeposit: req.body.securityDeposit || 0,
      contactPhone: req.body.contactPhone,
      contactEmail: req.body.contactEmail,
      owner: req.user.userId
    });
    
    await item.save();
    console.log("✅ Item saved successfully:", item._id);
    console.log("📦 Item name:", item.name);
    
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    console.error("Error creating item:", error);
    res.status(500).json({ success: false, message: error.message || "Server error" });
  }
});

// Update item
router.put("/:id", auth, async (req, res) => {
  try {
    const item = await Item.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.userId },
      req.body,
      { new: true }
    );
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }
    res.json({ success: true, data: item });
  } catch (error) {
    console.error("Error updating item:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Delete item
router.delete("/:id", auth, async (req, res) => {
  try {
    const item = await Item.findOneAndDelete({ _id: req.params.id, owner: req.user.userId });
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }
    res.json({ success: true, message: "Item deleted" });
  } catch (error) {
    console.error("Error deleting item:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;