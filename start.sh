#!/bin/bash

# BillVault Startup Script
echo "🚀 Starting BillVault Application..."
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if MongoDB is running
echo "📦 Checking MongoDB connection..."
if nc -z localhost 27017 2>/dev/null; then
    echo -e "${GREEN}✓ MongoDB is running on port 27017${NC}"
else
    echo -e "${YELLOW}⚠ MongoDB doesn't appear to be running on port 27017${NC}"
    echo "  Start MongoDB with: mongod"
    echo ""
fi

echo ""

# Start Backend
echo "Starting Backend Server..."
cd backend
npm run dev &
BACKEND_PID=$!
echo -e "${GREEN}✓ Backend started (PID: $BACKEND_PID)${NC}"
echo "  API running at: http://localhost:5000"
echo ""

# Wait a moment for backend to start
sleep 3

# Start Frontend
echo "Starting Frontend Development Server..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!
echo -e "${GREEN}✓ Frontend started (PID: $FRONTEND_PID)${NC}"
echo "  App running at: http://localhost:5173"
echo ""

echo -e "${GREEN}✓ BillVault is ready!${NC}"
echo ""
echo "Access the app at: ${GREEN}http://localhost:5173${NC}"
echo ""
echo "To stop the servers, press Ctrl+C or run:"
echo "  kill $BACKEND_PID $FRONTEND_PID"
echo ""

# Keep the script running
wait
