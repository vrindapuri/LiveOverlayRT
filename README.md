# RTSP Livestream Overlay Manager

A full-stack web application for playing RTSP livestreams and managing custom overlays in real-time. Built with React frontend and Flask backend, featuring a modern TV-style video player interface.

![Tech Stack](https://img.shields.io/badge/React-18-blue) ![Tech Stack](https://img.shields.io/badge/Flask-3.0-green) ![Tech Stack](https://img.shields.io/badge/MongoDB-6.0-brightgreen) ![Tech Stack](https://img.shields.io/badge/Python-3.8+-yellow)

## 🎯 Features

### ✨ Core Functionality
- **RTSP Livestream Playback** - Play video streams from RTSP URLs (with conversion support)
- **Real-time Overlay Management** - Add, edit, delete, and position overlays on video
- **Drag & Drop** - Intuitively move overlays anywhere on the video
- **Resizable Overlays** - Adjust overlay size with visual handles
- **Multiple Overlay Types** - Support for text and image overlays
- **Persistent Storage** - All overlays saved to MongoDB database

### 🎨 UI/UX Features
- **Premium TV Design** - Video displayed in a realistic TV frame with stand
- **Glassmorphism UI** - Modern, translucent design with blur effects
- **Animated Gradients** - Beautiful color transitions and glowing effects
- **Custom Modals** - Attractive confirmation and edit dialogs
- **Responsive Design** - Works on desktop and mobile devices
- **Real-time Updates** - Overlay changes reflect immediately on video

## 📁 Project Structure

```
RSTP/
├── RSTP/                          # Frontend (React)
│   ├── src/
│   │   ├── components/
│   │   │   ├── VideoPlayer.js     # TV-styled video player
│   │   │   ├── OverlayManager.js  # Add overlay form
│   │   │   ├── OverlayList.js     # Overlay list with edit/delete
│   │   │   ├── ConfirmModal.js    # Delete confirmation modal
│   │   │   └── EditOverlayModal.js # Edit overlay modal
│   │   ├── App.js                 # Main application component
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   └── README.md
│
├── RSTP Backend/                  # Backend (Flask + MongoDB)
│   ├── app.py                     # Flask API server
│   ├── requirements.txt           # Python dependencies
│   ├── .env.example               # Environment variables template
│   └── README.md
│
├── README.md                      # This file
├── SETUP.md                       # Detailed setup instructions
├── TROUBLESHOOTING.md             # Common issues and solutions
└── HOW_TO_START_STREAM.md         # Video streaming guide
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** v14 or higher ([Download](https://nodejs.org/))
- **Python** 3.8 or higher ([Download](https://www.python.org/downloads/))
- **MongoDB** ([Download](https://www.mongodb.com/try/download/community))

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd RSTP
   ```

2. **Backend Setup**
   ```bash
   cd "RSTP Backend"
   pip install -r requirements.txt
   ```

3. **Frontend Setup**
   ```bash
   cd ../RSTP
   npm install
   ```

### Running the Application

1. **Start MongoDB**
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   # or
   mongod
   ```

2. **Start Backend Server** (Terminal 1)
   ```bash
   cd "RSTP Backend"
   python app.py
   ```
   Backend will run on `http://localhost:5000`

3. **Start Frontend Server** (Terminal 2)
   ```bash
   cd RSTP
   npm start
   ```
   Frontend will open at `http://localhost:3000`

## 📖 Usage Guide

### Starting a Video Stream

1. Enter a video URL in the input field (supports MP4, HLS, or RTSP URLs)
2. Click "START STREAM" button
3. Video will play in the TV-styled player

**Quick Test URL:**
```
https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4
```

### Managing Overlays

#### Adding an Overlay
1. Click the "+" button in the "ADD OVERLAY" section
2. Select overlay type (Text or Image)
3. Enter content (text or image URL)
4. Click "Add Overlay"
5. Overlay appears on video at default position

#### Editing an Overlay
1. Click the ✎ (edit) button on any overlay card
2. Modify type, content, position, or size in the modal
3. Click "Update Overlay" to save changes

#### Positioning Overlays
- **Drag**: Click and drag the overlay by the ⋮⋮ handle
- **Resize**: Use the circular handle at bottom-right corner
- Changes save automatically to the database

#### Deleting an Overlay
1. Click the × (delete) button on any overlay card
2. Confirm deletion in the modal
3. Overlay is removed from video and database

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Get All Overlays
```http
GET /api/overlays
```
**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "type": "text",
    "content": "Hello World",
    "position": { "x": 100, "y": 50 },
    "size": { "width": 200, "height": 60 },
    "created_at": "2024-01-01T00:00:00",
    "updated_at": "2024-01-01T00:00:00"
  }
]
```

#### Create Overlay
```http
POST /api/overlays
Content-Type: application/json

{
  "type": "text",
  "content": "Hello World",
  "position": { "x": 50, "y": 50 },
  "size": { "width": 200, "height": 60 }
}
```

#### Get Single Overlay
```http
GET /api/overlays/<overlay_id>
```

#### Update Overlay
```http
PUT /api/overlays/<overlay_id>
Content-Type: application/json

{
  "content": "Updated Text",
  "position": { "x": 150, "y": 100 },
  "size": { "width": 250, "height": 80 }
}
```

#### Delete Overlay
```http
DELETE /api/overlays/<overlay_id>
```

#### Health Check
```http
GET /api/health
```

## 🎥 RTSP Streaming Solutions

Browsers cannot play RTSP streams directly. Here are solutions:

### Option 1: RTSP.me (Easiest)
1. Visit [https://rtsp.me/](https://rtsp.me/)
2. Enter your RTSP URL
3. Get the converted HLS/WebRTC URL
4. Use that URL in the application

### Option 2: FFmpeg HLS Conversion
```bash
ffmpeg -i rtsp://your-stream-url \
  -c copy \
  -f hls \
  -hls_time 2 \
  -hls_list_size 3 \
  -hls_flags delete_segments \
  stream.m3u8
```

### Option 3: Direct MP4/HLS URLs
For testing, use direct MP4 or HLS URLs that work in browsers.

## 🛠️ Technology Stack

### Frontend
- **React** 18 - UI framework
- **react-draggable** - Drag and drop functionality
- **react-resizable** - Resize handles for overlays
- **CSS3** - Glassmorphism, animations, gradients

### Backend
- **Flask** 3.0 - Web framework
- **PyMongo** 4.6 - MongoDB driver
- **Flask-CORS** - Cross-origin resource sharing
- **python-dotenv** - Environment variable management

### Database
- **MongoDB** - NoSQL database for overlay storage

## ⚙️ Configuration

### Backend Environment Variables

Create a `.env` file in `RSTP Backend/`:

```env
MONGO_URI=mongodb://localhost:27017/
```

Or use the default: `mongodb://localhost:27017/`

### Frontend Environment Variables

Create a `.env` file in `RSTP/` (optional):

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error**
- Ensure MongoDB is running: `mongod` or `net start MongoDB` (Windows)
- Check MongoDB URI in `.env` file
- Verify MongoDB is accessible on port 27017

**Port 5000 Already in Use**
- Change port in `app.py`: `app.run(port=5001)`
- Update frontend API URL accordingly

### Frontend Issues

**Overlays Not Loading**
- Check browser console for errors
- Verify backend is running on `http://localhost:5000`
- Test backend health: `http://localhost:5000/api/health`

**CORS Errors**
- Ensure Flask-CORS is installed
- Check backend CORS configuration in `app.py`

### Video Playback Issues

**RTSP URL Not Playing**
- RTSP requires conversion (use RTSP.me or FFmpeg)
- Try MP4/HLS URL for testing
- Check browser console for video errors

**Video Not Visible**
- Verify video URL is accessible
- Check browser's video codec support
- Try a different video format (MP4, HLS)

## 📝 Development

### Project Structure Details

- **Frontend Components**: Modular React components in `RSTP/src/components/`
- **Backend Routes**: RESTful API endpoints in `RSTP Backend/app.py`
- **Database Schema**: Overlays stored in MongoDB `rtsp_overlay.overlays` collection

### Adding New Features

1. **New Overlay Type**: Extend the `type` field in overlay schema
2. **New API Endpoint**: Add route in `app.py`
3. **UI Component**: Create component in `RSTP/src/components/`

## 📄 License

This project is created for educational and demonstration purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions:
1. Check `TROUBLESHOOTING.md` for common solutions
2. Review `SETUP.md` for detailed setup instructions
3. Check `HOW_TO_START_STREAM.md` for streaming help

---

**Built with ❤️ using React, Flask, and MongoDB**
