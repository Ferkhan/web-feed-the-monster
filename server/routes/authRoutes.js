const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Register new user
router.post('/register', async (req, res) => {
  try {
    const { name, password, age, school, grade, cedula } = req.body;

    // Validate required fields
    if (!name || !password || !age || !school || !grade || !cedula) {
      return res.status(400).json({ 
        message: 'All fields are required',
        fields: { name, password, age, school, grade, cedula }
      });
    }

    // Validate password length
    if (password.length < 6) {
      return res.status(400).json({ 
        message: 'Password must be at least 6 characters long' 
      });
    }

    // Check if user already exists by name or cédula
    const existingUser = await User.findOne({ 
      $or: [{ name }, { cedula }] 
    });
    if (existingUser) {
      return res.status(400).json({ 
        message: existingUser.name === name ? 'Username already taken' : 'Cédula already registered' 
      });
    }

    // Create new user
    const user = new User({
      name,
      password,
      age: parseInt(age),
      school,
      grade,
      cedula
    });

    await user.save();

    // Generate token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'your_jwt_secret_key_here',
      { expiresIn: '24h' }
    );

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        age: user.age,
        school: user.school,
        grade: user.grade,
        cedula: user.cedula,
        avatar: user.avatar
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      message: 'Error creating user',
      error: error.message 
    });
  }
});

// Login user
router.post('/login', async (req, res) => {
  try {
    const { cedula, password } = req.body;

    // Validate required fields
    if (!cedula || !password) {
      return res.status(400).json({ 
        message: 'Cédula and password are required' 
      });
    }

    // Find user by cédula
    const user = await User.findOne({ cedula });
    if (!user) {
      return res.status(401).json({ message: 'Invalid cédula or password' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid cédula or password' });
    }

    // Generate token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'your_jwt_secret_key_here',
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        age: user.age,
        school: user.school,
        grade: user.grade,
        cedula: user.cedula,
        avatar: user.avatar
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      message: 'Error logging in',
      error: error.message 
    });
  }
});

// Get current user
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ 
      message: 'Error fetching user data',
      error: error.message 
    });
  }
});

module.exports = router; 