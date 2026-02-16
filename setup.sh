#!/bin/bash

echo "========================================"
echo "  The Asas Group - MERN Stack Setup"
echo "========================================"
echo ""

# Check if Node.js is installed
echo "Checking Node.js installation..."
if command -v node &> /dev/null; then
    echo "✓ Node.js installed: $(node --version)"
else
    echo "✗ Node.js is not installed. Please install Node.js from https://nodejs.org"
    exit 1
fi

# Check MongoDB
echo "Checking MongoDB connection..."
echo "  Make sure MongoDB is running on localhost:27017"
echo ""

# Install Server Dependencies
echo "Installing server dependencies..."
cd server || exit 1
npm install
if [ $? -eq 0 ]; then
    echo "✓ Server dependencies installed"
else
    echo "✗ Failed to install server dependencies"
    exit 1
fi
cd ..

echo ""

# Install Client Dependencies
echo "Installing client dependencies..."
cd client || exit 1
npm install
if [ $? -eq 0 ]; then
    echo "✓ Client dependencies installed"
else
    echo "✗ Failed to install client dependencies"
    exit 1
fi
cd ..

echo ""
echo "========================================"
echo "  Setup Complete! 🎉"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Ensure MongoDB is running:"
echo "   mongod"
echo ""
echo "2. Start the backend server (Terminal 1):"
echo "   cd server"
echo "   npm run dev"
echo "   Server will run on: http://localhost:5000"
echo ""
echo "3. Start the frontend (Terminal 2):"
echo "   cd client"
echo "   npm run dev"
echo "   Frontend will run on: http://localhost:5173"
echo ""
echo "4. Open your browser to http://localhost:5173"
echo ""
echo "For more information, see README.md"
