const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  city: {                           // ← NEW: Add city field for filtering
    type: String,
    default: ''
  },
  image: {
    type: String,
    default: ""
  },
  condition: {
    type: String,
    enum: ["Excellent", "Very Good", "Good", "Fair", "Poor"],
    default: "Good"
  },
  availableFrom: {
    type: Date
  },
  availableTo: {
    type: Date
  },
  securityDeposit: {
    type: Number,
    default: 0
  },
  contactPhone: {
    type: String,
    required: true
  },
  contactEmail: {
    type: String
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Item", itemSchema);