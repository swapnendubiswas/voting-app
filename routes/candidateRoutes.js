const express = require('express');
const router = express.Router();

const Candidate = require('../models/candidate');
const { jwtAuthMiddleware } = require('../jwt');


// 🔐 ADMIN CHECK MIDDLEWARE
const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin only' });
  }
  next();
};



// ➕ ADD CANDIDATE (ADMIN ONLY)
router.post('/add', jwtAuthMiddleware, isAdmin, async (req, res) => {
  try {
    const { name, party, age } = req.body;

    if (!name || !party || !age) {
      return res.status(400).json({ message: 'All fields required' });
    }

    const candidate = await Candidate.create({
      name,
      party,
      age
    });

    res.status(201).json(candidate);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
});



// 📋 GET ALL CANDIDATES (PUBLIC)
router.get('/', async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ voteCount: -1 });
    res.json(candidates);
  } catch (err) {
    res.status(500).json({ message: 'Internal server error' });
  }
});



// 🗳️ VOTE FOR CANDIDATE (USER ONLY)
router.post('/vote/:id', jwtAuthMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    // ❌ admin cannot vote
    if (req.user.role === 'admin') {
      return res.status(403).json({ message: 'Admin cannot vote' });
    }

    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    // ❌ already voted check
    const alreadyVoted = candidate.votes.find(
      v => v.user.toString() === userId
    );

    if (alreadyVoted) {
      return res.status(400).json({ message: 'You have already voted' });
    }

    // ✅ record vote
    candidate.votes.push({ user: userId });
    candidate.voteCount += 1;

    await candidate.save();

    res.json({
      message: 'Vote successful',
      totalVotes: candidate.voteCount
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
});



// ❌ DELETE CANDIDATE (ADMIN ONLY)
router.delete('/:id', jwtAuthMiddleware, isAdmin, async (req, res) => {
  try {
    const deleted = await Candidate.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    res.json({ message: 'Candidate deleted successfully' });

  } catch (err) {
    res.status(500).json({ message: 'Invalid candidate ID' });
  }
});


module.exports = router;
