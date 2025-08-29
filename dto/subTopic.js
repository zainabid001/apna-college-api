const { body } = require("express-validator");

const subTopicDTO = {
    create: [
        body('name').notEmpty().withMessage('Name is required'),
        body('topic').notEmpty().withMessage('Topic is required'),
        body('leetcodeLink')
            .notEmpty().withMessage('LeetCode link is required')
            .isURL({ require_tld: false }).withMessage('LeetCode link must be a valid URL'),
        body('youtubeLink')
            .notEmpty().withMessage('YouTube link is required')
            .isURL({ require_tld: false }).withMessage('YouTube link must be a valid URL'),
        body('articleLink')
            .notEmpty().withMessage('Article link is required')
            .isURL({ require_tld: false }).withMessage('Article link must be a valid URL'),
        body('level').notEmpty().withMessage('Level is required')
    ]
};

module.exports = subTopicDTO;
