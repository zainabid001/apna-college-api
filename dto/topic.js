const { body } = require("express-validator");

const topicDTO = {
    create: [
        body('name').notEmpty().withMessage('Topic name is required'),
        body('isComplete').isBoolean().withMessage('isComplete must be boolean')
    ]
};

module.exports = topicDTO;