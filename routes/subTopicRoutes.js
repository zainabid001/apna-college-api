const express = require('express');
const { validationResult } = require('express-validator');
const SubTopic = require('../models/SubTopic');
const subTopicDTO = require('../dto/subTopic');
const authenticate = require('../middleware/authenticate');
const mongoose = require('mongoose');
const router = express.Router();

router.post('/', authenticate, subTopicDTO.create, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
        const { topic, name, isComplete, leetcodeLink, youtubeLink, articleLink, level } = req.body;

        const subTopic = await SubTopic.create({
            topic,
            name,
            isComplete,
            leetcodeLink,
            youtubeLink,
            articleLink,
            level
        });

        res.status(201).json({ message: 'SubTopic created successfully', subTopic });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// Get All SubTopics
router.get('/', async (req, res) => {
    try {
        const subTopics = await SubTopic.find();
        res.status(200).json({ subTopics });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// Get Single SubTopic by ID
router.get('/:subTopicId', authenticate, async (req, res) => {
    try {
        const { subTopicId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(subTopicId)) {
            return res.status(400).json({ error: 'Invalid SubTopic ID' });
        }
        const subTopic = await SubTopic.findById(subTopicId);
        if (!subTopic) return res.status(404).json({ error: 'SubTopic not found' });

        res.status(200).json({ subTopic });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});
// Update SubTopic by ID
router.put('/:subTopicId', authenticate, async (req, res) => {
    try {
        const { subTopicId } = req.params;
        const { topic, name, isComplete, leetcodeLink, youtubeLink, articleLink, level } = req.body;

        if (!mongoose.Types.ObjectId.isValid(subTopicId)) {
            return res.status(400).json({ error: 'Invalid SubTopic ID' });
        }
        const subTopic = await SubTopic.findById(subTopicId);
        if (!subTopic) return res.status(404).json({ error: 'SubTopic not found' });

        if (topic) subTopic.topic = topic;
        if (name) subTopic.name = name;
        if (isComplete !== undefined) subTopic.isComplete = isComplete;
        if (leetcodeLink) subTopic.leetcodeLink = leetcodeLink;
        if (youtubeLink) subTopic.youtubeLink = youtubeLink;
        if (articleLink) subTopic.articleLink = articleLink;
        if (level) subTopic.level = level;
        await subTopic.save();
        res.status(200).json({ message: 'SubTopic updated successfully', subTopic });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

module.exports = router;
