const express = require('express');
const { validationResult } = require('express-validator');
const Topic = require('../models/Topic');
const SubTopic = require('../models/SubTopic');
const authenticate = require('../middleware/authenticate');
const topicDTO = require('../dto/topic');
const mongoose = require('mongoose');
const router = express.Router();

// Create Topic
router.post('/', authenticate, topicDTO.create, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
        const { name, description, isComplete } = req.body;

        const existingTopic = await Topic.findOne({ name });
        if (existingTopic) return res.status(400).json({ errors: [{ msg: 'Topic already exists' }] });

        const topic = await Topic.create({ name, description, isComplete });

        res.status(201).json({ message: 'Topic created successfully', topic });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});
// Get All Topics
router.get('/',  async (req, res) => {
    try {
        const topics = await Topic.find();
        const topicsWithSubTopics = await Promise.all(
            topics.map(async (topic) => {
                const subTopics = await SubTopic.find({ topic: topic._id });
                return {
                    ...topic.toObject(),
                    subTopics
                };
            })
        );
        res.status(200).json({ topics: topicsWithSubTopics });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// Get One Topic
router.get('/:topicId', authenticate, async (req, res) => {
    try {
        const { topicId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(topicId)) {
            return res.status(400).json({ error: 'Invalid Topic ID' });
        }
        const topic = await Topic.findById(topicId);
        if (!topic) return res.status(404).json({ error: 'Topic not found' });

        const subTopics = await SubTopic.find({ topic: topicId });
        res.status(200).json({
            topic,
            subTopics
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});
// upddate Topic
router.put('/:topicId', authenticate, async (req, res) => {
    try {
        const { topicId } = req.params;
        const { name, isComplete } = req.body;
        // Check if topic exists
        const topic = await Topic.findById(topicId);
        if (!topic) return res.status(404).json({ error: 'Topic not found' });
        if (name && name !== topic.name) {
            const existingTopic = await Topic.findOne({ name });
            if (existingTopic) return res.status(400).json({ error: 'Topic name already exists' });
        }
        topic.name = name || topic.name;
        if (isComplete !== undefined) topic.isComplete = isComplete;
        await topic.save();
        res.status(200).json({ message: 'Topic updated successfully', topic });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

module.exports = router;
