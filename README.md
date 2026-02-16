# The Asas Group - MERN Stack

A full-stack MERN application for The Asas Group, featuring a modern neumorphic design, animated backgrounds, and integrated contact form system.

## 🏗️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, React Router, AOS (Animate On Scroll)
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Integration**: Discord Webhook notifications

## 📁 Project Structure

```
The_Asas_Group_Production/
├── client/                 # React frontend
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service layer
│   │   ├── App.jsx        # Main app with routing
│   │   ├── main.jsx       # React entry point
│   │   └── index.css      # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── server/                # Express backend
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── server.js         # Server entry point
│   ├── .env              # Environment variables
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Install MongoDB** (if not already installed):
   - Download from [MongoDB Community Server](https://www.mongodb.com/try/download/community)
   - Or use MongoDB Atlas (cloud database)

2. **Install server dependencies**:
```bash
cd server
npm install
```

3. **Install client dependencies**:
```bash
cd ../client
npm install
```

### Configuration

1. **Server Environment Variables**:
   - Navigate to `/server` directory
   - Copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```
   - Update the values in `.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/asas-group
   DISCORD_WEBHOOK_URL=your_discord_webhook_url_here
   NODE_ENV=development
   ```

2. **Start MongoDB**:
   - If using local MongoDB, ensure it's running:
   ```bash
   mongod
   ```

### Running the Application

You'll need two terminal windows:

**Terminal 1 - Backend Server**:
```bash
cd server
npm run dev
```
Server runs on: http://localhost:5000

**Terminal 2 - Frontend**:
```bash
cd client
npm run dev
```
Frontend runs on: http://localhost:5173

## 🎨 Features

### Frontend
- ✨ **Neumorphic/Soft UI Design** - Modern glassmorphism effects
- 🎬 **Animated Particle Background** - Canvas-based particle system
- 📱 **Fully Responsive** - Mobile-first design
- 🎭 **AOS Animations** - Scroll-triggered animations
- 🧭 **Smooth Navigation** - React Router with smooth scrolling
- 📝 **Contact Modal** - Client-side form validation
- 🎨 **Custom Tailwind Config** - Extended color palette and shadows

### Backend
- 🗄️ **MongoDB Integration** - Contact form data persistence
- 🔔 **Discord Notifications** - Webhook integration for new contacts
- ✅ **Form Validation** - Server-side validation with Mongoose
- 🔒 **CORS Enabled** - Secure cross-origin requests
- 🚀 **RESTful API** - Clean API structure

## 📡 API Endpoints

### Contact Form
- **POST** `/api/contact`
  - Submit contact form
  - Required fields: `name`, `email`, `inquiryType`
  - Optional: `message`
  - Sends Discord notification
  - Saves to MongoDB

### Health Check
- **GET** `/api/health`
  - Returns server status

## 🛠️ Development

### Build for Production

**Frontend**:
```bash
cd client
npm run build
```

**Backend**:
```bash
cd server
npm start
```

## 🎯 Routes

- `/` - Home page
- `/apex` - Apex Strategic Unit
- `/socket-logic` - SocketLogic Unit
- `/ascend` - Ascend Unit
- `/the-shield` - The Shield Unit

## 📝 Environment Variables

### Server (.env)
```env
PORT=5000                                    # Server port
MONGODB_URI=mongodb://localhost:27017/asas-group  # MongoDB connection string
DISCORD_WEBHOOK_URL=https://discord.com/...       # Discord webhook URL
NODE_ENV=development                              # Environment mode
```

## 🎨 Design System

### Colors
- **Slate**: Primary text and backgrounds
- **Gold**: Accent color (#d4af37)
- **Navy**: Dark backgrounds
- **Soft White**: Light backgrounds

### Fonts
- **Serif**: Playfair Display (headings)
- **Sans**: Inter (body text)
- **Mono**: JetBrains Mono (code)

### Shadows
- `shadow-soft`: Neumorphic base shadow
- `shadow-floating`: Floating element shadow
- `shadow-glow`: Gold glow effect
- `shadow-inner-soft`: Inset neumorphic shadow

## 🐛 Troubleshooting

### PowerShell Execution Policy Error
If you encounter script execution errors on Windows:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### MongoDB Connection Error
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- For Atlas, ensure IP whitelist includes your IP

### Port Already in Use
- Change `PORT` in server `.env`
- Update proxy in `client/vite.config.js` to match

## 📄 License

© 2026 The Asas Group. All rights reserved.

## 🙏 Acknowledgments

- Design inspired by modern neumorphic UI principles
- Particle animation concept from creative coding community
- Fasset payment integration
