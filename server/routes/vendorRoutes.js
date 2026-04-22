import express from 'express';
import Vendor from '../models/Vendor.js';

const router = express.Router();

// @desc    Create a new vendor
// @route   POST /api/vendors
router.post('/', async (req, res) => {
  try {
    const { businessName, email, phone, category, password } = req.body;

    const vendorExists = await Vendor.findOne({ email });
    if (vendorExists) {
      return res.status(400).json({ message: 'Vendor with this email already exists' });
    }

    const vendor = await Vendor.create({
      businessName,
      email,
      phone,
      category,
      password
    });

    res.status(201).json(vendor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all vendors
// @route   GET /api/vendors
router.get('/', async (req, res) => {
  try {
    const vendors = await Vendor.find({}).sort({ createdAt: -1 });
    res.json(vendors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update vendor status
// @route   PATCH /api/vendors/:id/status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const vendor = await Vendor.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    res.json(vendor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Vendor Login
// @route   POST /api/vendors/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const vendor = await Vendor.findOne({ email });

    // 1. Check if vendor exists
    if (!vendor) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // 2. Check password (direct comparison for now as requested)
    if (vendor.password !== password) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // 3. Check status (Only "active" vendors can log in)
    if (vendor.status !== 'active') {
      return res.status(403).json({ 
        message: `Your account is ${vendor.status}. Please contact the administrator.` 
      });
    }

    // 4. Success Response
    res.json({
      _id: vendor._id,
      businessName: vendor.businessName,
      email: vendor.email,
      role: 'vendor'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
