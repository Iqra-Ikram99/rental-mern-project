const express = require('express');
const router = express.Router();
const Rental = require('../models/Rental');
const Item = require('../models/Item');
const { protect } = require('../middleware/auth');

// ========== GET user's rentals (Dashboard) ==========
router.get('/my-rentals', protect, async (req, res) => {
  try {
    const rentals = await Rental.find({ renterId: req.user.id }).sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: rentals.length,
      data: rentals
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', success: false });
  }
});

// ========== GET user's listings rentals (Owner view) ==========
router.get('/my-listed-rentals', protect, async (req, res) => {
  try {
    const rentals = await Rental.find({ ownerId: req.user.id }).sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: rentals.length,
      data: rentals
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', success: false });
  }
});

// ========== POST create rental request ==========
router.post('/create', protect, async (req, res) => {
  try {
    const { itemId, rentalStart, rentalEnd } = req.body;
    
    const item = await Item.findById(itemId);
    
    if (!item) {
      return res.status(404).json({ message: 'Item not found', success: false });
    }
    
    const rental = await Rental.create({
      itemId: item._id,
      itemName: item.name,
      itemPrice: item.price,
      itemImage: item.image,
      itemCategory: item.category,
      itemLocation: item.location,
      renterId: req.user.id,
      renterName: req.user.fullName,
      renterPhone: req.user.phone,
      ownerId: item.ownerId,
      ownerName: item.ownerName,
      ownerPhone: item.contactPhone,
      rentalStart,
      rentalEnd,
      status: 'pending'
    });
    
    res.status(201).json({
      success: true,
      message: 'Rental request sent',
      data: rental
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message, success: false });
  }
});

// ========== PUT update rental status ==========
router.put('/:id/status', protect, async (req, res) => {
  try {
    const { status } = req.body;
    const rental = await Rental.findById(req.params.id);
    
    if (!rental) {
      return res.status(404).json({ message: 'Rental not found', success: false });
    }
    
    rental.status = status;
    await rental.save();
    
    // If rental is active, update item status
    if (status === 'active') {
      await Item.findByIdAndUpdate(rental.itemId, { status: 'rented' });
    }
    
    // If rental is completed, update item status back to available
    if (status === 'completed') {
      await Item.findByIdAndUpdate(rental.itemId, { status: 'available' });
    }
    
    res.json({
      success: true,
      message: 'Rental status updated',
      data: rental
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message, success: false });
  }
});

module.exports = router;