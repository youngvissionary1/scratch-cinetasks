const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { 
        type: String, 
        enum: ['deposit', 'withdrawal', 'task_payment', 'coin_purchase', 'offerwall', 'tip'],
        required: true
    },
    amount: { type: Number, required: true },
    status: { 
        type: String, 
        enum: ['pending', 'completed', 'failed', 'cancelled'],
        default: 'pending'
    },
    reference: { type: String, unique: true },
    description: { type: String },
    metadata: { type: Object },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transaction', transactionSchema);