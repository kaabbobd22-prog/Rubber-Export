const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true }, // e.g., "Rubber Sheet"
  shortDescription: String,
  fullDescription: String,
  specifications: {
    grade: String,
    packaging: String,
    origin: String,
    moq: String,
    availability: { type: String, default: "In Stock" }
  },
  images: [String], // Cloudinary URLs
  featured: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);