const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String },
    isArtist: { type: Boolean, default: false },
    artistId: { type: String, unique: true, sparse: true },
    walletBalance: { type: Number, default: 0 },
    coinBalance: { type: Number, default: 1000 },
    rating: { type: Number, default: 0 },
    skills: [String],
    profileImage: { type: String },
    isBanned: { type: Boolean, default: false },
    proGoldExpiry: { type: Date },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);