// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost/teamwork-tracker');

// User Schema
const userSchema = new mongoose.Schema({
    email: String,
    password: String,
    name: String,
    role: String,
    team: String
});

const User = mongoose.model('User', userSchema);

// Authentication routes
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (user) {
        const token = jwt.sign({ userId: user._id }, 'secret');
        res.json({ token, user });
    } else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

app.listen(3000, () => console.log('Server running on port 3000'));