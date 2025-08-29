const { body } = require("express-validator");

const userDTO = {
    register: [
        body('name').notEmpty().withMessage('Name is Required'),
        body('email').notEmpty().withMessage('Email is Required'),
        body('password').notEmpty().withMessage('Password is Required'),
    ],
    login: [
        body('email').notEmpty().withMessage('Email is Required'),
        body('password').notEmpty().withMessage('Password is Required'),
    ],
}

module.exports = userDTO;