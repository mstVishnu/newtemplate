import express from 'express';
import Lead from '../models/Lead.js';

const router = express.Router();

// @desc    Get all leads
// @route   GET /api/leads
router.get('/', async (req, res) => {
  try {
    const leads = await Lead.find({});
    res.json(leads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create a new lead
// @route   POST /api/leads
router.post('/', async (req, res) => {
  const { first_name, last_name, phone_number, email, source, status, priority_score, agentName, vendorId, userId } = req.body;

  let calculatedPriority = 'Medium';
  const score = parseInt(priority_score) || 0;
  if (score <= 30) calculatedPriority = 'Low';
  else if (score <= 60) calculatedPriority = 'Medium';
  else calculatedPriority = 'High';

  try {
    const lead = new Lead({
      first_name,
      last_name,
      phone_number,
      email,
      source,
      status,
      priority: calculatedPriority,
      priority_score: score,
      agentName,
      vendorId,
      userId,
    });

    const createdLead = await lead.save();
    
    // Trigger Automation Engine
    import('../services/automationService.js').then(m => {
        m.processTrigger('lead_created', createdLead);
    }).catch(err => console.error("Automation error:", err));

    res.status(201).json(createdLead);
  } catch (error) {
    console.error("Error creating lead:", error);
    res.status(400).json({ message: error.message });
  }
});

// @desc    Update a lead
// @route   PUT /api/leads/:id
router.put('/:id', async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    // Update fields if provided
    Object.assign(lead, req.body);
    
    // If priority_score changed, recalculate priority label
    if (req.body.priority_score !== undefined) {
        const score = parseInt(req.body.priority_score) || 0;
        if (score <= 30) lead.priority = 'Low';
        else if (score <= 60) lead.priority = 'Medium';
        else lead.priority = 'High';
        lead.priority_score = score;
    }

    const updatedLead = await lead.save();
    res.json(updatedLead);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @desc    Delete a lead
// @route   DELETE /api/leads/:id
router.delete('/:id', async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    await lead.deleteOne();
    res.json({ message: 'Lead removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
