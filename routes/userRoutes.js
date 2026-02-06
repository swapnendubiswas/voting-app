const express = require('express');
const router = express.Router();
const User = require('../models/user');
const { generateToken, jwtAuthMiddleware } = require('../jwt');

// signup
router.post('/signup', async (req, res) => {
    const { name, aadharNumber, password, role } = req.body;
    if (!name || !aadharNumber || !password)
        return res.status(400).json({ message: 'All fields required' });

    const user = await User.create({ name, aadharNumber, password, role });
    const token = generateToken({ id: user._id, role: user.role });
    res.status(201).json({ token });
});

// login
router.post('/login', async (req, res) => {
    const { aadharNumber, password } = req.body;
    const user = await User.findOne({ aadharNumber });

    if (!user || !(await user.comparePassword(password)))
        return res.status(401).json({ message: 'Invalid credentials' });

    const token = generateToken({ id: user._id, role: user.role });
    res.json({ token });
});

// profile
router.get('/profile', jwtAuthMiddleware, async (req, res) => {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
});

// change password
router.put('/profile/password', jwtAuthMiddleware, async (req, res) => {
    const user = await User.findById(req.user.id);
    user.password = req.body.newPassword;
    await user.save();
    res.json({ message: 'Password updated' });
});

module.exports = router;
