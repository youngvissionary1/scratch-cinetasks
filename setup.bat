@echo off
echo ========================================
echo   SCRATCH-cinetask COMPLETE SETUP
echo ========================================
echo.

echo Step 1: Creating project structure...
mkdir SCRATCH-cinetask
cd SCRATCH-cinetask
mkdir frontend backend

echo Step 2: Copy all frontend files...
echo (Copy all 12 HTML files to frontend folder)
echo.

echo Step 3: Setting up backend...
cd backend

echo Creating package.json...
echo {
echo   "name": "scratch-backend",
echo   "version": "1.0.0",
echo   "main": "server.js",
echo   "scripts": {
echo     "start": "node server.js",
echo     "dev": "nodemon server.js"
echo   },
echo   "dependencies": {
echo     "express": "^4.18.2",
echo     "mongoose": "^7.0.0",
echo     "cors": "^2.8.5",
echo     "dotenv": "^16.0.3"
echo   }
echo } > package.json

echo Creating server.js...
echo // Paste the complete server.js code here > server.js

echo Creating .env file...
echo PORT=5000 > .env
echo MONGODB_URI=mongodb://localhost:27017/scratchcinetask >> .env

echo Step 4: Installing dependencies...
npm install

echo Step 5: Installing MongoDB...
echo Please install MongoDB from:
echo https://www.mongodb.com/try/download/community
echo.

echo Step 6: Starting MongoDB...
echo Open new terminal and run: mongod
echo.

echo Step 7: Starting backend...
npm start

echo.
echo ========================================
echo   ✅ SETUP COMPLETE!
echo ========================================
echo.
echo 🌐 Frontend: Open any HTML file in browser
echo 🔧 Backend: http://localhost:5000
echo 📊 MongoDB: mongodb://localhost:27017
echo.
echo 📞 Support: Open browser console for errors
pause