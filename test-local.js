// Test local MongoDB connection
const mongoose = require('mongoose');

async function testLocalDB() {
    console.log('🧪 Testing Local MongoDB Connection...');
    
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/testdb', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        
        console.log('✅ Local MongoDB Connected!');
        
        // Create test collection
        const Test = mongoose.model('Test', new mongoose.Schema({ name: String, date: Date }));
        
        // Insert test data
        await Test.create({ name: 'SCRATCH Local Test', date: new Date() });
        
        // Count documents
        const count = await Test.countDocuments();
        console.log(`📝 Test documents: ${count}`);
        
        // Clean up
        await Test.deleteMany({});
        
        mongoose.disconnect();
        console.log('🎉 Local MongoDB is working perfectly!');
        console.log('🚀 You can now run: npm start');
        
    } catch (error) {
        console.error('❌ Error:', error.message);
        console.log('\n🔧 Troubleshooting:');
        console.log('1. Make sure MongoDB is installed');
        console.log('2. Run: mongod (to start MongoDB)');
        console.log('3. For Windows: Check if MongoDB service is running');
        console.log('4. For macOS: brew services start mongodb-community');
    }
}

testLocalDB();