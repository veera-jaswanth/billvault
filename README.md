# BillVault - Location-Based Bill Management System

A complete full-stack web application for managing bills with location-based notifications, bill uploads, and return deadline tracking.

## Tech Stack

### Frontend
- React 18 + Vite
- JavaScript (not TypeScript)
- Axios for HTTP requests
- CSS3 with mobile-first responsive design

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- Bcrypt for password hashing

## Features

### Authentication
- User registration and login
- JWT token management
- Protected routes
- Auto-logout on 401 response

### Location Tracking
- Browser geolocation permission request
- Real-time location tracking via Geolocation API
- Mock shopping locations (Central Mall, Downtown Plaza, Tech Hub Store)
- Non-dismissible modal when entering shopping areas

### Bill Upload
- **Offline**: Camera capture or image file upload with base64 encoding
- **Digital**: SMS/WhatsApp/Email bill content extraction using regex
- Auto-attached metadata: date/time, GPS coordinates
- Form validation

### Bill Management
- Timeline dashboard of all bills
- Search by merchant name or order ID
- Filter by source (Offline/SMS/WhatsApp/Email)
- Filter by date range
- Return deadline tracking
- Expiring bills alert (within 7 days)
- Delete bills

## Project Structure

```
BillVault/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── billController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Bill.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── billRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── LocationPermissionRequest.jsx
    │   │   ├── LocationModal.jsx
    │   │   ├── BillUpload.jsx
    │   │   ├── DigitalBillUpload.jsx
    │   │   ├── BillCard.jsx
    │   │   ├── BillDashboard.jsx
    │   │   └── *.css
    │   ├── contexts/
    │   │   └── AuthContext.jsx
    │   ├── hooks/
    │   │   └── useLocationTracking.js
    │   ├── utils/
    │   │   ├── api.js
    │   │   ├── location.js
    │   │   └── billUtils.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    ├── vite.config.js
    ├── .env
    └── index.html
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/billvault
JWT_SECRET=your_secret_key_change_in_production_12345
```

4. Ensure MongoDB is running:
```bash
# If using local MongoDB
mongod
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Bills
- `POST /api/bills/upload` - Upload a bill (protected)
- `GET /api/bills` - Get all bills with pagination and filters (protected)
- `GET /api/bills/search` - Search bills by merchant name or order ID (protected)
- `GET /api/bills/expiring` - Get bills expiring within 7 days (protected)
- `DELETE /api/bills/:id` - Delete a bill (protected)

## Mock Shopping Locations

The app includes three mock locations for testing:

1. **Central Mall** - New York (40.7128, -74.0060, 500m radius)
2. **Downtown Plaza** - Los Angeles (34.0522, -118.2437, 300m radius)
3. **Tech Hub Store** - San Francisco (37.7749, -122.4194, 400m radius)

To test location features, you can:
- Use a geolocation spoofing browser extension
- Modify the location values in `frontend/src/utils/location.js`
- Use development tools to simulate location

## Features Details

### Non-Dismissible Location Modal
When a user enters a shopping location, a modal appears that cannot be dismissed by clicking outside. Users must either:
1. Click "I'll Upload a Bill" and proceed to upload
2. Click "No Purchase Made" to dismiss

### Return Deadline Tracking
- Bills show days remaining until return deadline
- Yellow warning for bills expiring within 7 days
- Red expired status for bills past deadline
- Expiring bills alert at top of dashboard

### Digital Bill Extraction
Extracts information from bill text using regex patterns:
- Merchant name
- Amount
- Order ID
- Return period

### Search & Filter
- Real-time search by merchant name or order ID
- Filter by bill source (Offline/SMS/WhatsApp/Email)
- Clear filters button
- Pagination support

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected API endpoints
- CORS enabled
- Base64 image encoding for secure storage
- MongoDB text indexes for secure search

## Mobile-First Design

The entire application is designed mobile-first with:
- Responsive layouts using CSS Grid and Flexbox
- Mobile-optimized navigation
- Touch-friendly buttons and inputs
- Optimized image loading
- Mobile viewport configuration

## Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `sudo systemctl status mongod`
- Check connection URI in `.env`
- Verify MongoDB is listening on port 27017

### CORS Issues
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in frontend `.env`
- Backend CORS middleware is configured to accept requests from port 5173

### Location Permission Issues
- Browser must support Geolocation API
- HTTPS required for production
- Check browser location permission settings
- Test with actual location or geolocation spoofing tool

### Token Not Persisting
- Check browser localStorage settings
- Ensure cookies are not blocked
- Clear localStorage and try again: `localStorage.clear()`

## Development Notes

- No external paid APIs used - all features use mock data
- Image uploads stored as base64 strings in MongoDB
- Text search uses MongoDB text indexes for performance
- Haversine formula for accurate distance calculation
- Real-time location tracking with watchPosition

## License

MIT

## Support

For issues or questions, please create an issue in the repository.
