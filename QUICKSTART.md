# BillVault - Quick Start Guide

## ✅ Fixed Bugs

The following bugs have been fixed:
1. ✓ Invalid package versions in package.json (jsonwebtoken, axios, mongoose)
2. ✓ Route ordering in Express (GET /expiring before GET /:id)
3. ✓ Missing App.css import
4. ✓ Response handling for expiring bills in frontend

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ 
- MongoDB running locally or MongoDB Atlas

### Quick Start (Recommended)

Make the startup script executable and run it:

```bash
chmod +x start.sh
./start.sh
```

This will automatically start both backend and frontend servers.

### Manual Setup

#### 1. Start MongoDB

```bash
# macOS with Homebrew
brew services start mongodb-community

# Or run MongoDB directly
mongod
```

#### 2. Start Backend Server

```bash
cd backend
npm run dev
```

Expected output:
```
Server running on port 5000
MongoDB connected: localhost
```

#### 3. Start Frontend (in a new terminal)

```bash
cd frontend
npm run dev
```

Expected output:
```
  VITE v5.x.x  ready in xxx ms
  ➜  Local:   http://localhost:5173/
```

## 🌐 Access the Application

Open your browser and go to: **http://localhost:5173**

## 📝 Default Test Credentials

You'll need to create an account first. Try these:

**Test User:**
- Email: test@example.com
- Password: password123
- Name: Test User

## 🎮 Test Features

### 1. Authentication
- Click "Sign Up" to create a new account
- Use "Login" to sign in

### 2. Location Permission
- When first logging in, you'll be asked for location permission
- Click "Allow Location Access" to enable location tracking

### 3. Upload Bills

**Offline Bill:**
- Navigate to "Upload Bill" tab
- Take a photo or upload an image
- Enter merchant name (required) and other details
- Click "Upload Bill"

**Digital Bill:**
- Navigate to "Digital Bill" tab
- Paste bill text (SMS, WhatsApp, or Email format)
- System will auto-extract merchant name, amount, order ID
- Click "Extract Data" to review and edit
- Click "Upload Bill"

### 4. Dashboard
- View all uploaded bills
- Search by merchant name or order ID
- Filter by source type (Offline, SMS, WhatsApp, Email)
- See return deadline alerts
- Delete bills

## 🧪 Test Mock Locations

To simulate entering a shopping location, you can:

1. **Option A: Use Browser Extension**
   - Install a geolocation spoofing extension
   - Set location to one of these:
     - Central Mall: 40.7128, -74.0060 (New York)
     - Downtown Plaza: 34.0522, -118.2437 (Los Angeles)
     - Tech Hub Store: 37.7749, -122.4194 (San Francisco)

2. **Option B: Modify Location Code**
   - Edit `frontend/src/utils/location.js`
   - Change mock locations to your current coordinates
   - Re-run the frontend

3. **Option C: Developer Tools**
   - Open DevTools → Sensors (if available)
   - Set custom coordinates

When you enter a mock location, a modal will appear asking you to upload a bill.

## 🔧 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Start MongoDB first
```bash
mongod
```

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution:** Kill the process or use different port
```bash
# Kill process on port 5000
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### Node Modules Issues
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### CORS Issues
- Ensure backend is running on http://localhost:5000
- Ensure frontend is running on http://localhost:5173
- Check that VITE_API_URL in .env is correct

### Images Not Uploading
- Max file size is 50MB (configured in backend)
- Ensure image is in valid format (jpg, png, gif, etc.)
- Check browser console for errors

## 📊 API Endpoints Reference

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get profile (protected)

### Bills
- `POST /api/bills/upload` - Upload bill (protected)
- `GET /api/bills` - Get all bills (protected)
- `GET /api/bills/search?q=query` - Search bills (protected)
- `GET /api/bills/expiring` - Get expiring bills (protected)
- `DELETE /api/bills/:id` - Delete bill (protected)

## 🛑 Stop the Application

Press `Ctrl+C` in the terminal, or:

```bash
# Kill specific processes
kill -9 $BACKEND_PID $FRONTEND_PID
```

## 📚 Additional Resources

- **Frontend**: React 18 + Vite + Axios
- **Backend**: Express.js + MongoDB + JWT
- **Database**: MongoDB (local or Atlas)

## ✨ Key Features

✅ User authentication with JWT
✅ Location-based notifications
✅ Photo bill uploads with base64 encoding
✅ Digital bill text extraction using regex
✅ Return deadline tracking
✅ Search and filter bills
✅ Mobile-first responsive design
✅ Protected API routes

## 🐛 Bug Reports

If you encounter any issues:

1. Check the browser console (F12)
2. Check the backend terminal output
3. Ensure all services are running (MongoDB, Backend, Frontend)
4. Try clearing localStorage: `localStorage.clear()`

## 📝 Notes

- All images are stored as base64 strings in MongoDB
- Tokens are stored in localStorage (not production-grade)
- Mock locations used for testing
- No external paid APIs required

Enjoy using BillVault! 🎉
