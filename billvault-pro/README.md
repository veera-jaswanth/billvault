# BillVault Pro

AI-powered location-based bill management system with no authentication required for hackathon demo.

## 🚀 Features

- **No Authentication**: Instant access with device ID
- **AI Bill Scanner**: OCR processing with confidence scores
- **Location Tracking**: Geofencing and shopping zone detection
- **Beautiful UI**: Glassmorphism design with smooth animations
- **Mobile-First**: Responsive design for all devices
- **Offline-First**: Service workers for offline functionality
- **Analytics**: Interactive charts and spending insights
- **Gamification**: Achievements and progress tracking

## 🛠️ Tech Stack

### Frontend
- React 18 + Vite
- JavaScript (No TypeScript)
- CSS3 with Glassmorphism
- Axios for API calls
- Chart.js for analytics
- UUID for device identification

### Backend
- Node.js + Express
- MongoDB with Mongoose
- JWT-free authentication (Device ID)
- Rate limiting and validation
- Mock OCR service

## 📁 Project Structure

```
billvault-pro/
├── frontend/
│   ├── public/
│   │   ├── manifest.json
│   │   └── service-worker.js
│   ├── src/
│   │   ├── components/
│   │   │   ├── Onboarding/
│   │   │   ├── Bills/
│   │   │   ├── Analytics/
│   │   │   ├── Location/
│   │   │   ├── Notifications/
│   │   │   ├── Chatbot/
│   │   │   ├── Gamification/
│   │   │   ├── OCR/
│   │   │   └── Common/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── config/
│   ├── server.js
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB
- npm or yarn

### Installation

1. **Clone and setup backend:**
```bash
cd billvault-pro/backend
npm install
npm run dev
```

2. **Setup frontend:**
```bash
cd ../frontend
npm install
npm run dev
```

3. **Start MongoDB** (if not running):
```bash
mongod
```

### Environment Variables

Create `.env` in backend directory:
```
MONGODB_URI=mongodb://localhost:27017/billvault-pro
PORT=5000
```

## 🎯 Key Features Implementation

### Device ID Authentication
- Auto-generated UUID v4 on first visit
- Stored in localStorage
- No passwords, sessions, or JWT tokens

### First-Time User Experience
1. Welcome screen (shown once)
2. Onboarding carousel (3 slides)
3. Quick setup (optional name, currency)
4. Instant dashboard access

### Bill Upload Methods
- 📸 Camera capture with live preview
- 📁 File upload with drag-and-drop
- 💬 Text input (SMS/WhatsApp/Email)
- AI OCR processing with confidence animation

### Location Features
- Geolocation permission request
- Mock shopping zones with coordinates
- Real-time distance tracking
- Geofencing entry/exit detection

### UI/UX Highlights
- Glassmorphism design
- Smooth animations (300ms transitions)
- Flip card interactions
- Skeleton loaders
- Toast notifications
- Mobile-first responsive

## 📱 PWA Features

- Install prompt
- Offline mode
- Background sync
- Push notifications
- App shortcuts

## 🎮 Gamification

- Achievement badges
- Points system
- Progress tracking
- Leaderboards
- Confetti animations

## 📊 Analytics

- Monthly spending trends
- Category breakdown (pie chart)
- Top merchants (bar chart)
- Budget tracking
- Export capabilities

## 🔒 Security

- Device-based isolation
- Rate limiting (200 req/15min per device)
- Input validation
- No sensitive data storage

## 🚀 Deployment

### Backend
```bash
npm run build
npm start
```

### Frontend
```bash
npm run build
npm run preview
```

## 🤝 Contributing

This is a hackathon project. Feel free to enhance and add features!

## 📄 License

MIT License - see LICENSE file for details.

## 🎯 Demo Flow

1. Open app → Welcome screen
2. Quick setup (optional)
3. Dashboard with empty state
4. Upload first bill (camera/file/text)
5. View bill cards with flip animation
6. Explore analytics and map
7. Check achievements and settings

---

Built with ❤️ for hackathons and productivity