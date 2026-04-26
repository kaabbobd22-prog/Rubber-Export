const express = require('express');
const router = express.Router();
const Inquiry = require('../models/Inquiry');

// @desc    Get all inquiries (For Admin)
// @route   GET /api/inquiries
router.get('/', async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json({ success: true, data: inquiries });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @desc    Create new inquiry (Public)
// @route   POST /api/inquiries
router.post('/', async (req, res) => {
  try {
    const inquiry = await Inquiry.create(req.body);
    res.status(201).json({ success: true, data: inquiry });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

module.exports = router;