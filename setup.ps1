# The Asas Group - MERN Stack Setup Script
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  The Asas Group - MERN Stack Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed. Please install Node.js from https://nodejs.org" -ForegroundColor Red
    exit 1
}

# Check if MongoDB is running
Write-Host "Checking MongoDB connection..." -ForegroundColor Yellow
Write-Host "  Make sure MongoDB is running on localhost:27017" -ForegroundColor Gray
Write-Host ""

# Install Server Dependencies
Write-Host "Installing server dependencies..." -ForegroundColor Yellow
Set-Location server
try {
    npm install
    Write-Host "✓ Server dependencies installed" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to install server dependencies" -ForegroundColor Red
    Set-Location ..
    exit 1
}
Set-Location ..

Write-Host ""

# Install Client Dependencies
Write-Host "Installing client dependencies..." -ForegroundColor Yellow
Set-Location client
try {
    npm install
    Write-Host "✓ Client dependencies installed" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to install client dependencies" -ForegroundColor Red
    Set-Location ..
    exit 1
}
Set-Location ..

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setup Complete! 🎉" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Ensure MongoDB is running:" -ForegroundColor White
Write-Host "   mongod" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Start the backend server (Terminal 1):" -ForegroundColor White
Write-Host "   cd server" -ForegroundColor Gray
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host "   Server will run on: http://localhost:5000" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Start the frontend (Terminal 2):" -ForegroundColor White
Write-Host "   cd client" -ForegroundColor Gray
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host "   Frontend will run on: http://localhost:5173" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Open your browser to http://localhost:5173" -ForegroundColor White
Write-Host ""
Write-Host "For more information, see README.md" -ForegroundColor Cyan
