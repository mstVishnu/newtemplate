import express from 'express';
import Stage from '../models/Stage.js';

const router = express.Router();

// @desc    Get all stages
// @route   GET /api/stages
router.get('/', async (req, res) => {
  try {
    let stages = await Stage.find({});
    // If no stages, create and provide some defaults
    if (stages.length === 0) {
        const defaults = [
            { name: "New Lead" },
            { name: "Contacted" },
            { name: "Qualified" },
            { name: "Proposal Sent" },
            { name: "Negotiation" },
            { name: "Closed Won" }
        ];
        await Stage.insertMany(defaults);
        stages = await Stage.find({}); // Re-fetch to get IDs
    }
    res.json(stages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Add a new stage
// @route   POST /api/stages
router.post('/', async (req, res) => {
  const { name, vendorId, userId } = req.body;

  try {
    const stageExists = await Stage.findOne({ name });
    if (stageExists) {
        return res.status(400).json({ message: 'Stage already exists' });
    }

    const stage = new Stage({
      name,
      vendorId,
      userId,
    });

    const createdStage = await stage.save();
    res.status(201).json(createdStage);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @desc    Update a stage
// @route   PUT /api/stages/:id
router.put('/:id', async (req, res) => {
  try {
    const stage = await Stage.findById(req.params.id);
    if (!stage) {
      return res.status(404).json({ message: 'Stage not found' });
    }
    stage.name = req.body.name || stage.name;
    const updatedStage = await stage.save();
    res.json(updatedStage);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @desc    Delete a stage
// @route   DELETE /api/stages/:id
router.delete('/:id', async (req, res) => {
  try {
    await Stage.findByIdAndDelete(req.params.id);
    res.json({ message: 'Stage deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
