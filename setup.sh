#!/bin/bash

# RTSP Livestream Overlay Manager - Setup Script
# This script helps set up the development environment

echo "🚀 RTSP Livestream Overlay Manager - Setup"
echo "=========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v14 or higher."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null && ! command -v python &> /dev/null; then
    echo "❌ Python is not installed. Please install Python 3.8 or higher."
    echo "   Download from: https://www.python.org/downloads/"
    exit 1
fi

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null && ! pgrep -x "MongoDB" > /dev/null; then
    echo "⚠️  MongoDB doesn't appear to be running."
    echo "   Please start MongoDB before running the application."
    echo "   Windows: net start MongoDB"
    echo "   macOS/Linux: sudo systemctl start mongod"
    echo ""
fi

echo "✅ Prerequisites check passed!"
echo ""

# Setup Backend
echo "📦 Setting up Backend..."
cd "RSTP Backend"

if [ ! -f ".env" ]; then
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env 2>/dev/null || echo "MONGO_URI=mongodb://localhost:27017/" > .env
fi

echo "📥 Installing Python dependencies..."
pip install -r requirements.txt

if [ $? -eq 0 ]; then
    echo "✅ Backend setup complete!"
else
    echo "❌ Backend setup failed. Please check errors above."
    exit 1
fi

cd ..

# Setup Frontend
echo ""
echo "📦 Setting up Frontend..."
cd RSTP

echo "📥 Installing Node.js dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Frontend setup complete!"
else
    echo "❌ Frontend setup failed. Please check errors above."
    exit 1
fi

cd ..

echo ""
echo "🎉 Setup complete!"
echo ""
echo "To start the application:"
echo "  1. Terminal 1 - Backend:  cd 'RSTP Backend' && python app.py"
echo "  2. Terminal 2 - Frontend:  cd RSTP && npm start"
echo ""
echo "Backend will run on: http://localhost:5000"
echo "Frontend will run on: http://localhost:3000"
echo ""
