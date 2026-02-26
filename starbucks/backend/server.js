const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for users (for demo purposes)
const users = [];

// Sign in endpoint
app.post('/api/signin', (req, res) => {
    const { username, password, keepSignedIn } = req.body;

    console.log('Sign in attempt:', {
        username,
        password: '***',
        keepSignedIn,
        timestamp: new Date().toISOString()
    });

    // Store user data
    const user = {
        id: users.length + 1,
        username,
        password, // In production, you should hash passwords!
        keepSignedIn,
        createdAt: new Date().toISOString()
    };

    users.push(user);

    console.log('User signed in successfully:', {
        id: user.id,
        username: user.username,
        totalUsers: users.length
    });

    console.log('All users:', users.map(u => ({ id: u.id, username: u.username })));

    res.status(200).json({
        success: true,
        message: 'Sign in successful',
        user: {
            id: user.id,
            username: user.username
        }
    });
});

// Get all users endpoint (for testing)
app.get('/api/users', (req, res) => {
    res.status(200).json({
        success: true,
        users: users.map(u => ({
            id: u.id,
            username: u.username,
            createdAt: u.createdAt
        }))
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
    console.log('Endpoints:');
    console.log(`  POST http://localhost:${PORT}/api/signin`);
    console.log(`  GET  http://localhost:${PORT}/api/users`);
});
