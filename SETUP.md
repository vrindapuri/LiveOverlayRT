# Quick Setup Guide

## Step-by-Step Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd "RSTP Backend"

# Install Python dependencies
pip install -r requirements.txt

# Make sure MongoDB is running
# Windows: net start MongoDB
# macOS/Linux: sudo systemctl start mongod

# Run the Flask server
python app.py
```

Backend will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
# Navigate to frontend directory (in a new terminal)
cd RSTP

# Install Node.js dependencies
npm install

# Start the React development server
npm start
```

Frontend will open at `http://localhost:3000`

### 3. Testing the Application

1. Open `http://localhost:3000` in your browser
2. Enter an RTSP URL (or use an HLS/MP4 URL for direct testing)
   - For testing, you can use: `https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4`
3. Click "Start Stream"
4. Add overlays using the "Add Overlay" panel
5. Drag and resize overlays on the video

## RTSP URL Examples

Since browsers can't play RTSP directly, here are options:

### Option 1: Use RTSP.me
1. Go to https://rtsp.me/
2. Enter your RTSP URL
3. Get the converted URL
4. Use that in the app

### Option 2: Use HLS/MP4 URLs for Testing
- HLS: `https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8`
- MP4: `https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4`

### Option 3: Set up FFmpeg Conversion
```bash
ffmpeg -i rtsp://your-stream-url \
  -c copy \
  -f hls \
  -hls_time 2 \
  -hls_list_size 3 \
  -hls_flags delete_segments \
  stream.m3u8
```

## Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify port 5000 is not in use
- Check Python version (3.8+)

### Frontend won't start
- Check Node.js version (14+)
- Delete `node_modules` and run `npm install` again
- Check if port 3000 is available

### Overlays not saving
- Verify backend is running
- Check browser console for API errors
- Verify MongoDB connection

### Video won't play
- RTSP URLs need conversion (use RTSP.me or FFmpeg)
- Try an MP4/HLS URL first to test the app
- Check browser console for errors
