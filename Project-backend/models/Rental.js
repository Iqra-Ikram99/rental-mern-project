const mongoose = require('mongoose');

const rentalSchema = new mongoose.Schema({
  itemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Item',
    required: true
  },
  itemName: {
    type: String,
    required: true
  },
  itemPrice: {
    type: Number,
    required: true
  },
  itemImage: {
    type: String
  },
  itemCategory: {
    type: String
  },
  itemLocation: {
    type: String
  },
  renterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  renterName: {
    type: String
  },
  renterPhone: {
    type: String
  },
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  ownerName: {
    type: String
  },
  ownerPhone: {
    type: String
  },
  rentalStart: {
    type: Date,
    required: true
  },
  rentalEnd: {
    type: Date,
    required: true
  },
  totalDays: {
    type: Number
  },
  totalPrice: {
    type: Number
  },
  status: {
    type: String,
    enum: ['pending', 'active', 'completed', 'cancelled'],
    default: 'pending'
  },
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  review: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Calculate total days and price before saving
rentalSchema.pre('save', function(next) {
  if (this.rentalStart && this.rentalEnd) {
    const days = Math.ceil((this.rentalEnd - this.rentalStart) / (1000 * 60 * 60 * 24));
    this.totalDays = days;
    this.totalPrice = days * this.itemPrice;
  }
  next();
});

module.exports = mongoose.model('Rental', rentalSchema);