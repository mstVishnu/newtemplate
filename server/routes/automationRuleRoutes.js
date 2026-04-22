import express from 'express';
import AutomationRule from '../models/AutomationRule.js';

const router = express.Router();

// @desc    Get all rules
// @route   GET /api/automation-rules
router.get('/', async (req, res) => {
  try {
    const rules = await AutomationRule.find({});
    res.json(rules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create a new rule
// @route   POST /api/automation-rules
router.post('/', async (req, res) => {
  try {
    console.log('Incoming Rule Data:', req.body);
    const rule = new AutomationRule(req.body);
    const createdRule = await rule.save();
    res.status(201).json(createdRule);
  } catch (error) {
    console.error('Save Rule Error:', error.message);
    res.status(400).json({ message: error.message });
  }
});

// @desc    Update a rule (toggle status, etc.)
// @route   PUT /api/automation-rules/:id
router.put('/:id', async (req, res) => {
    try {
      const rule = await AutomationRule.findById(req.params.id);
      if (!rule) {
        return res.status(404).json({ message: 'Rule not found' });
      }
      
      Object.assign(rule, req.body);
      const updatedRule = await rule.save();
      res.json(updatedRule);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
});

// @desc    Delete a rule
// @route   DELETE /api/automation-rules/:id
router.delete('/:id', async (req, res) => {
  try {
    await AutomationRule.findByIdAndDelete(req.params.id);
    res.json({ message: 'Rule removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
