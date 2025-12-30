📖 SCRATCH-cinetask - Complete README

🎯 Project Overview

SCRATCH-cinetask is a revolutionary Nigerian platform that combines freelance task marketplace with video streaming and social features. Users can earn money by completing tasks, then spend their earnings on movies, music, and subscriptions.

🌟 Key Features

· 💼 Freelance Marketplace - Post and complete tasks with escrow protection
· 🎬 Video Streaming - Movies & music with Google Drive integration
· 🎵 TikTok-style Feed - Vertical video discovery with tipping
· 💰 Payment System - Paystack integration for deposits/withdrawals
· 👑 Pro Gold 4K - Premium subscription for artists
· 🎯 Offerwall - Earn coins by completing surveys & app installs
· 🔐 Admin Dashboard - Full platform management with PIN access

📁 Project Structure

```
SCRATCH-cinetask/
├── frontend/                 # All 12 HTML pages
│   ├── load.html            # Loading screen with auth check
│   ├── landing.html         # Landing page
│   ├── auth.html            # Login/Signup
│   ├── dashboard.html       # Main dashboard
│   ├── feed.html            # TikTok-style video feed
│   ├── tasks.html           # Task marketplace
│   ├── post-task.html       # Task creation
│   ├── task-hub.html        # Task management & chat
│   ├── cinema.html          # Movie streaming
│   ├── studio.html          # Artist uploads
│   ├── wallet.html          # Financial management
│   └── store.html           # Shop & subscriptions
│
├── backend/                 # Node.js backend
│   ├── server.js           # Main server file
│   ├── package.json        # Dependencies
│   ├── .env               # Environment variables
│   ├── models/            # MongoDB schemas
│   │   ├── User.js
│   │   ├── Task.js
│   │   └── Transaction.js
│   └── test-local.js      # Database test
│
└── README.md              # This file
```

🚀 Quick Start Guide

1. Prerequisites

· Node.js (v14 or higher)
· MongoDB (local or Atlas)
· Modern web browser
· Internet connection (for API keys)

2. Local Setup (5 Minutes)

```bash
# 1. Clone/Copy project files
mkdir SCRATCH-cinetask
cd SCRATCH-cinetask

# 2. Install MongoDB (if not installed)
# Windows: Download from mongodb.com
# Mac: brew install mongodb-community
# Ubuntu: sudo apt install mongodb

# 3. Start MongoDB
mongod

# 4. Set up backend
cd backend
npm install
npm start

# 5. Open frontend
# Open any HTML file in browser
# Start with load.html
```

3. Production Deployment

```bash
# Frontend: Netlify/Vercel/GitHub Pages
# Backend: Railway/Render/Heroku
# Database: MongoDB Atlas (Free 512MB)
# Domain: Namecheap/GoDaddy
```

🔧 Configuration

Environment Variables (.env)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/scratchcinetask
JWT_SECRET=your_jwt_secret_here
PAYSTACK_SECRET_KEY=sk_live_your_key_here
```

API Keys Required

1. Paystack - For payments
2. Google Drive - For video storage
3. Telegram Bot - For authentication
4. AdGem - For offerwall
5. AdSense - For ads

🎨 Frontend Pages

1. Load Screen (load.html)

· Checks user authentication
· Redirects based on token
· Animations for new/returning users

2. Landing Page (landing.html)

· Conversion-focused design
· Artist vs Client tabs
· "How it Works" section

3. Authentication (auth.html)

· Email/password registration
· Telegram one-tap login
· Artist registration with 7-day trial

4. Dashboard (dashboard.html)

· Real-time stats
· Active tasks
· Top earners widget
· Admin access: Double-click + 5-second hold on profile icon
  · PIN: 141612 or 44620

5. Video Feed (feed.html)

· TikTok-style vertical scrolling
· Double-tap to tip coins
· "Hire" button for quick hiring
· In-feed ads every 5 videos

6. Task Marketplace (tasks.html)

· Tab 1: Freelance gigs (Design, Writing, Dev)
· Tab 2: Quick Earn (Offerwall)
· Filtering by category/budget
· Apply to tasks directly

7. Task Creation (post-task.html)

· Multi-step form
· Escrow funding required
· Task boosting option
· Paystack integration

8. Task Hub (task-hub.html)

· Real-time chat with file sharing
· Work submission & approval
· Dispute resolution
· Payment release

9. Cinema (cinema.html)

· Movie catalog with Google Drive streaming
· Music player with search
· Live comments
· 5-minute session expiry
· Fullscreen capability

10. Artist Studio (studio.html)

· Upload 4K music/videos
· Analytics dashboard
· Subscriber management
· Pro Gold 4K upgrade

11. Wallet (wallet.html)

· Balance tracking
· Deposit/Withdraw via Paystack
· Transaction history
· Coin conversion

12. Store (store.html)

· Pro Gold 4K subscriptions
· Coin bundles
· Skill verification tests
· Task/content boosts

🔗 API Endpoints

Authentication

· POST /api/register - User registration
· POST /api/login - User login
· POST /api/telegram/auth - Telegram OAuth

Tasks

· GET /api/tasks - List all tasks
· POST /api/tasks/create - Create task
· POST /api/tasks/:id/apply - Apply to task

Payments

· POST /api/payment/deposit - Deposit funds
· POST /api/payment/withdraw - Withdraw funds
· GET /api/user/:id/transactions - Transaction history

Content

· GET /api/content/movies - List movies
· GET /api/content/music - List music
· GET /api/stream/:id - Get streaming URL

Admin

· GET /api/admin/stats - Platform statistics
· POST /api/admin/ban-user - Ban user
· POST /api/admin/add-content - Add content

🎯 Admin Access

To access admin dashboard:

1. Go to dashboard
2. Double-click profile icon
3. Hold for 5 seconds
4. Enter PIN: 141612 or 44620

Admin Features:

· View earnings analytics
· Ban/unban users
· Approve/decline requests
· Upload Google Drive videos
· Manage all platform features

💰 Revenue Streams

1. Platform Fees - 10% on all task payments
2. Pro Gold 4K - ₦5,000/month subscriptions
3. Offerwall Commission - 30% from AdGem
4. Task Boosts - ₦2,000 per boost
5. Ad Revenue - Google AdSense
6. Content Boosts - ₦1,000 per 1,000 views
7. Skill Verification - ₦1,000 per test

🛠️ Technical Stack

Frontend

· HTML5, CSS3, JavaScript (Vanilla)
· Responsive design
· Mobile-first approach
· No frameworks (for speed)

Backend

· Node.js + Express.js
· MongoDB + Mongoose
· JWT authentication
· RESTful API

Third-party Services

· Paystack - Payment processing
· Google Drive - Video storage
· Telegram Bot - Authentication
· AdGem - Offerwall
· AdSense - Advertising

🔒 Security Features

· JWT token authentication
· Escrow payment protection
· Admin PIN access
· Input validation
· XSS protection
· Secure password handling

📱 Mobile Responsiveness

All pages are optimized for:

· Mobile (320px - 480px)
· Tablet (481px - 768px)
· Desktop (769px+)

🎨 Design System

· Colors: Gold (#FFD700), Red (#FF4500), Blue (#00CED1), Green (#32CD32), Black (#0a0a0a)
· Typography: Segoe UI, Arial, sans-serif
· Icons: Emoji icons + custom SVG
· Animations: Smooth transitions & loading states

🚨 Error Handling

· User-friendly error messages
· Console logging for debugging
· Graceful degradation
· Network error detection

📊 Database Schema

Users Collection

```javascript
{
  username: String,
  email: String,
  password: String,
  walletBalance: Number,
  coinBalance: Number,
  isArtist: Boolean,
  artistId: String,
  proGoldExpiry: Date,
  isBanned: Boolean
}
```

Tasks Collection

```javascript
{
  title: String,
  description: String,
  budget: Number,
  clientId: ObjectId,
  freelancerId: ObjectId,
  status: String,
  deadline: Date,
  escrowAmount: Number
}
```

Transactions Collection

```javascript
{
  userId: ObjectId,
  type: String,
  amount: Number,
  status: String,
  reference: String,
  description: String
}
```

🚀 Deployment Guide

Step 1: Frontend Hosting

```bash
# Option A: Netlify (Free)
1. Push frontend to GitHub
2. Connect Netlify to repo
3. Deploy with default settings

# Option B: Vercel
vercel --prod
```

Step 2: Backend Hosting

```bash
# Option A: Railway (Recommended)
1. Create Railway account
2. Connect GitHub repo
3. Add MongoDB database
4. Set environment variables
5. Deploy

# Option B: Render
1. Create Web Service
2. Connect repo
3. Add MongoDB
4. Set build command: npm install
5. Set start command: node server.js
```

Step 3: Database Setup

```bash
# MongoDB Atlas (Free)
1. Create account at mongodb.com
2. Build free cluster
3. Create database user
4. Whitelist IP (0.0.0.0/0 for testing)
5. Get connection string
6. Update .env file
```

Step 4: Domain Setup

1. Purchase domain (Namecheap, GoDaddy)
2. Point DNS to hosting provider
3. Add SSL certificate (auto on Netlify/Vercel)

🔍 Testing

Manual Testing Checklist

· User registration
· Login/Logout
· Task creation
· Task application
· Payment deposit
· Content streaming
· Admin access
· Mobile responsiveness
· Form validation
· Error handling

Automated Testing (Future)

```bash
# Install test dependencies
npm install --save-dev jest supertest

# Run tests
npm test
```

📈 Performance Optimization

· Image optimization
· Lazy loading
· Code minification
· CDN for static assets
· Database indexing
· Caching strategy

🤝 Community Links

· WhatsApp: https://chat.whatsapp.com/KGLi5AZqcH1FTxUoTscw2N
· Telegram: https://t.me/+60VfBwiQ5Z01Yjk0
· Support: fundrelay18@gmail.com

📝 License

All Rights Reserved © 2024 SCRATCH-cinetask

👥 Team

· Project Manager: [Your Name]
· Developer: SCRATCH Development Team
· Designer: SCRATCH Design Team

🆘 Support

For technical support:

1. Check browser console for errors
2. Verify MongoDB is running
3. Check backend server logs
4. Email: fundrelay18@gmail.com

🎉 Congratulations!

Your SCRATCH-cinetask platform is now ready for launch. Follow the deployment guide to go live, then start marketing to your first users!

---

✨ Next Steps:

1. Deploy to production
2. Test all features
3. Add your content
4. Market to users
5. Monitor analytics
6. Scale as needed

🚀 Launch Checklist:

· All pages tested
· Payment working
· Content uploaded
· Admin configured
· Domain connected
· SSL installed
· Backup configured
· Analytics tracking
· Social media setup

Happy Launching! 🎉