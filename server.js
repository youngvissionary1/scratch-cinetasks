require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend if in same folder
app.use(express.static(path.join(__dirname, '../frontend')));

// Connect to LOCAL MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/scratchcinetask';

mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ Local MongoDB Connected Successfully'))
.catch(err => console.error('❌ MongoDB Connection Error:', err));

// Import models
const User = require('./models/User');
const Task = require('./models/Task');
const Transaction = require('./models/Transaction');

// Basic Routes for Testing
app.get('/api/status', (req, res) => {
    res.json({
        status: 'running',
        message: 'SCRATCH Backend is live!',
        database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
        timestamp: new Date().toISOString()
    });
});

// User Registration
app.post('/api/register', async (req, res) => {
    try {
        const { username, email, password, phone, isArtist } = req.body;
        
        // Check if user exists
        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            return res.status(400).json({ success: false, error: 'User already exists' });
        }
        
        // Create user (in production, hash password)
        const user = new User({
            username,
            email,
            password: password, // In production: await bcrypt.hash(password, 10)
            phone,
            isArtist,
            artistId: isArtist ? `ART${Date.now().toString().slice(-6)}` : null,
            walletBalance: 0,
            coinBalance: 1000, // Give free coins for testing
            proGoldExpiry: isArtist ? new Date(Date.now() + 7*24*60*60*1000) : null
        });
        
        await user.save();
        
        res.json({
            success: true,
            message: 'User registered successfully',
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                isArtist: user.isArtist,
                artistId: user.artistId,
                walletBalance: user.walletBalance,
                coinBalance: user.coinBalance
            }
        });
        
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// User Login
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Find user (in production, verify password with bcrypt)
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ success: false, error: 'User not found' });
        }
        
        // Simple password check for testing
        if (user.password !== password) {
            return res.status(401).json({ success: false, error: 'Invalid password' });
        }
        
        // Generate simple token (use JWT in production)
        const token = Buffer.from(`${user._id}:${Date.now()}`).toString('base64');
        
        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                isArtist: user.isArtist,
                artistId: user.artistId,
                walletBalance: user.walletBalance,
                coinBalance: user.coinBalance,
                profileImage: user.profileImage
            }
        });
        
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get User Profile
app.get('/api/user/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }
        
        res.json({
            success: true,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                isArtist: user.isArtist,
                artistId: user.artistId,
                walletBalance: user.walletBalance,
                coinBalance: user.coinBalance,
                rating: user.rating,
                skills: user.skills,
                profileImage: user.profileImage,
                createdAt: user.createdAt
            }
        });
        
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Create Task
app.post('/api/tasks/create', async (req, res) => {
    try {
        const { title, description, category, budget, clientId, deadline } = req.body;
        
        const task = new Task({
            title,
            description,
            category,
            budget,
            clientId,
            deadline: deadline ? new Date(deadline) : new Date(Date.now() + 7*24*60*60*1000),
            status: 'open',
            escrowAmount: budget,
            platformFee: budget * 0.1,
            createdAt: new Date()
        });
        
        await task.save();
        
        res.json({
            success: true,
            message: 'Task created successfully',
            task: {
                id: task._id,
                title: task.title,
                description: task.description,
                category: task.category,
                budget: task.budget,
                status: task.status,
                deadline: task.deadline
            }
        });
        
    } catch (error) {
        console.error('Create task error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get All Tasks
app.get('/api/tasks', async (req, res) => {
    try {
        const tasks = await Task.find({ status: 'open' })
            .populate('clientId', 'username')
            .sort({ createdAt: -1 })
            .limit(50);
        
        res.json({
            success: true,
            tasks: tasks.map(task => ({
                id: task._id,
                title: task.title,
                description: task.description,
                category: task.category,
                budget: task.budget,
                client: task.clientId ? task.clientId.username : 'Unknown',
                status: task.status,
                deadline: task.deadline,
                createdAt: task.createdAt
            }))
        });
        
    } catch (error) {
        console.error('Get tasks error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Deposit Simulation
app.post('/api/payment/deposit', async (req, res) => {
    try {
        const { userId, amount, method } = req.body;
        
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }
        
        // Update user balance
        user.walletBalance += amount;
        await user.save();
        
        // Create transaction record
        const transaction = new Transaction({
            userId,
            type: 'deposit',
            amount,
            status: 'completed',
            reference: `DEP_${Date.now()}_${userId}`,
            description: `Deposit via ${method}`,
            createdAt: new Date()
        });
        
        await transaction.save();
        
        res.json({
            success: true,
            message: 'Deposit successful',
            balance: user.walletBalance,
            transaction: {
                id: transaction._id,
                amount: transaction.amount,
                reference: transaction.reference,
                createdAt: transaction.createdAt
            }
        });
        
    } catch (error) {
        console.error('Deposit error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Withdraw Simulation
app.post('/api/payment/withdraw', async (req, res) => {
    try {
        const { userId, amount, bankDetails } = req.body;
        
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }
        
        if (user.walletBalance < amount) {
            return res.status(400).json({ success: false, error: 'Insufficient balance' });
        }
        
        // Calculate fee (1.5%)
        const fee = Math.floor(amount * 0.015);
        const netAmount = amount - fee;
        
        // Update user balance
        user.walletBalance -= amount;
        await user.save();
        
        // Create transaction record
        const transaction = new Transaction({
            userId,
            type: 'withdrawal',
            amount: netAmount,
            status: 'pending',
            reference: `WTH_${Date.now()}_${userId}`,
            description: `Withdrawal to ${bankDetails.bankName}`,
            metadata: { bankDetails, fee, netAmount },
            createdAt: new Date()
        });
        
        await transaction.save();
        
        res.json({
            success: true,
            message: 'Withdrawal request submitted',
            netAmount,
            fee,
            balance: user.walletBalance,
            transaction: {
                id: transaction._id,
                amount: transaction.amount,
                reference: transaction.reference,
                status: transaction.status,
                createdAt: transaction.createdAt
            }
        });
        
    } catch (error) {
        console.error('Withdrawal error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get User Transactions
app.get('/api/user/:id/transactions', async (req, res) => {
    try {
        const transactions = await Transaction.find({ userId: req.params.id })
            .sort({ createdAt: -1 })
            .limit(20);
        
        res.json({
            success: true,
            transactions: transactions.map(t => ({
                id: t._id,
                type: t.type,
                amount: t.amount,
                status: t.status,
                description: t.description,
                reference: t.reference,
                createdAt: t.createdAt
            }))
        });
        
    } catch (error) {
        console.error('Get transactions error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Content Management (Movies/Music)
const movies = [
    {
        id: '1',
        title: 'Jagun Jagun',
        description: 'A young warrior rises in ancient Yorubaland',
        year: '2023',
        duration: '2h 14m',
        rating: '8.2',
        price: 500,
        type: 'movie',
        thumbnail: '🎬',
        gdriveLink: 'https://drive.google.com/file/d/1EXAMPLE/preview'
    },
    {
        id: '2',
        title: 'The Black Book',
        description: 'Action thriller about revenge and justice',
        year: '2023',
        duration: '2h 5m',
        rating: '7.8',
        price: 200,
        type: 'movie',
        thumbnail: '🎥',
        gdriveLink: 'https://drive.google.com/file/d/2EXAMPLE/preview'
    }
];

const music = [
    {
        id: '1',
        title: 'Calm Down',
        artist: 'Rema',
        album: 'Rave & Roses',
        duration: '3:39',
        type: 'music',
        thumbnail: '🎵'
    },
    {
        id: '2',
        title: 'People',
        artist: 'Libianca',
        album: 'People',
        duration: '3:43',
        type: 'music',
        thumbnail: '🎵'
    }
];

app.get('/api/content/movies', (req, res) => {
    res.json({ success: true, movies });
});

app.get('/api/content/music', (req, res) => {
    res.json({ success: true, music });
});

// Stream Content (simulated)
app.get('/api/stream/:id', (req, res) => {
    const movie = movies.find(m => m.id === req.params.id);
    if (!movie) {
        return res.status(404).json({ success: false, error: 'Content not found' });
    }
    
    // Simulate signed URL that expires in 2 hours
    const expiresAt = Date.now() + (2 * 60 * 60 * 1000);
    const signedUrl = `${movie.gdriveLink}&expires=${expiresAt}`;
    
    res.json({
        success: true,
        url: signedUrl,
        expiresAt,
        movie: {
            title: movie.title,
            duration: movie.duration,
            price: movie.price
        }
    });
});

// Community Links
app.get('/api/community/links', (req, res) => {
    res.json({
        success: true,
        links: {
            whatsapp: 'https://chat.whatsapp.com/KGLi5AZqcH1FTxUoTscw2N',
            telegram: 'https://t.me/+60VfBwiQ5Z01Yjk0'
        }
    });
});

// Admin Endpoints
app.get('/api/admin/stats', async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalTasks = await Task.countDocuments();
        const totalTransactions = await Transaction.countDocuments();
        const totalRevenue = await Transaction.aggregate([
            { $match: { type: 'deposit', status: 'completed' } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);
        
        res.json({
            success: true,
            stats: {
                totalUsers,
                totalTasks,
                totalTransactions,
                totalRevenue: totalRevenue[0]?.total || 0,
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('Admin stats error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Serve frontend routes (for SPA)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        error: 'Internal server error'
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 SCRATCH Backend running on http://localhost:${PORT}`);
    console.log(`📊 MongoDB: ${mongoose.connection.readyState === 1 ? 'Connected' : 'Connecting...'}`);
    console.log(`📁 Database: ${MONGODB_URI}`);
});