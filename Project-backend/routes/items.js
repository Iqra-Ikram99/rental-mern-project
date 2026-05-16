const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Item = require("../models/Item");

// Get all items (with filtering)
router.get("/", async (req, res) => {
  try {
    let query = {};
    
    // Search by term - FIXED
    if (req.query.search && req.query.search.trim() !== '') {
      query.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } }
      ];
    }
    
    // Filter by category
    if (req.query.category && req.query.category !== 'All') {
      query.category = req.query.category;
    }
    
    console.log('Search query:', req.query.search); // Add this for debugging
    console.log('MongoDB query:', query); // Add this for debugging
    
    const items = await Item.find(query);
    console.log('Items found:', items.length); // Add this for debugging
    
    res.json({ success: true, data: items });
  } catch (error) {
    console.error("Error fetching items:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Get user's items
router.get("/user/my-items", auth, async (req, res) => {
  try {
    const items = await Item.find({ owner: req.user.userId });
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
    console.log("Received item data:", req.body);
    console.log("User ID:", req.user.userId);
    
    const item = new Item({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      location: req.body.location,
      image: req.body.image,
      condition: req.body.condition,
      availableFrom: req.body.availableFrom,
      availableTo: req.body.availableTo,
      securityDeposit: req.body.securityDeposit,
      contactPhone: req.body.contactPhone,
      contactEmail: req.body.contactEmail,
      owner: req.user.userId
    });
    
    await item.save();
    console.log("Item saved successfully:", item._id);
    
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