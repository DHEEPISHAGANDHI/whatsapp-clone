const express = require('express');
const cors = require('cors');
const User = require('../models/User');
const Message = require('../models/Message');

const router = express.Router();

// @route POST /api/users/login
// @desc Create or identify user by username
router.post('/users/login', async (req, res) => {
  try {
    const { username } = req.body;
    if (!username || username.trim() === '') {
      return res.status(400).json({ error: 'Username is required' });
    }

    // Find or create
    let user = await User.findOne({ username: username.trim() });
    if (!user) {
      user = await User.create({ username: username.trim() });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route GET /api/users
// @desc Get all users (except current)
router.get('/users', async (req, res) => {
  try {
    const { currentUserId } = req.query;
    let query = {};
    if (currentUserId) {
      query._id = { $ne: currentUserId };
    }
    const users = await User.find(query).sort({ username: 1 });
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route GET /api/messages/:userId1/:userId2
// @desc Get messages between two users
router.get('/messages/:userId1/:userId2', async (req, res) => {
  try {
    const { userId1, userId2 } = req.params;
    const messages = await Message.find({
      $or: [
        { sender: userId1, receiver: userId2 },
        { sender: userId2, receiver: userId1 }
      ]
    }).sort({ createdAt: 1 });
    
    res.json(messages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
