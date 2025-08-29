const express = require('express');
const User = require('../models/User');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userDTO = require('../dto/user');
const mongoose = require('mongoose');

// Create user
router.post('/register', userDTO.register, async (request, response) => {
  let errors = validationResult(request);
  if (!errors.isEmpty()) {
    return response.status(400).json({ errors: errors.array() });
  }
  try {
    let { name, email, password } = request.body;
    let user = await User.findOne({ email: email });
    if (user) {
      return response.status(401).json({
        errors: [
          { msg: 'User Already Exists' }
        ]
      });
    }
    let salt = await bcrypt.genSalt(10);
    password = await bcrypt.hash(password, salt);

    user = new User({ name, email, password });
    await user.save();
    await response.status(200).json({ msg: 'Registration is Success', user: user });
  }
  catch (error) {
    console.error(error);
    await response.status(500).json({ errors: [{ msg: error.message }] });
  }
});

// login User
router.post('/login', userDTO.login, async (request, response) => {
  let errors = validationResult(request);
  if (!errors.isEmpty()) {
    return response.status(400).json({ errors: errors.array() });
  }

  try {
    let { email, password } = request.body;
    let user = await User.findOne({ email: email });
    if (!user) {
      return response.status(401).json({ errors: [{ msg: 'Invalid Credentials' }] });
    }
    let isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return response.status(401).json({ errors: [{ msg: 'Invalid Credentials' }] });
    }
    let payload = {
      user: {
        id: user.id,
        name: user.name
      }
    };
    jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: 3600000000000 }, (err, token) => {
      if (err) throw err;
      response.status(200).json({
        msg: 'Login Success',
        user: {
          name: user?.name,
          email: user?.email,
          token: token,
        }
      });
    });

  }
  catch (error) {
    console.error(error);
    await response.status(500).json({ errors: [{ msg: error.message }] });
  }
});
// Get all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// Get a single user by ID
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: 'Invalid user ID' });
    }
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
