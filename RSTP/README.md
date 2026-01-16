# RTSP Livestream Overlay Manager

A React-based web application for playing RTSP livestreams and managing custom overlays in real-time.

## Features

- **Livestream Playback**: Play RTSP streams with basic controls (Play, Pause, Volume)
- **Overlay Management**: Add, edit, and delete text and image overlays
- **Drag & Drop**: Move overlays freely on the video
- **Resizable Overlays**: Adjust overlay size dynamically
- **Real-time Updates**: Overlays update instantly on the video stream
- **Persistent Storage**: Overlay configurations saved in MongoDB

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## RTSP Streaming Notes

Browsers cannot play RTSP streams directly. For production use, you have several options:

1. **Use RTSP.me** or similar services that convert RTSP to HLS/WebRTC
2. **Set up an HLS conversion server** using FFmpeg:
   ```bash
   ffmpeg -i rtsp://your-stream-url -c copy -f hls -hls_time 2 -hls_list_size 3 -hls_flags delete_segments stream.m3u8
   ```
3. **Use WebRTC** with a media server like Kurento or Janus
4. **Use MP4/HLS URLs directly** for testing (the player supports these formats)

## Usage

1. Enter an RTSP URL (or HLS/MP4 URL for direct playback)
2. Click "Start Stream" to begin playback
3. Use the "Add Overlay" panel to create text or image overlays
4. Drag overlays on the video to reposition them
5. Resize overlays using the handle in the bottom-right corner
6. Manage overlays from the overlay list panel

## API Integration

The frontend connects to the backend API at `http://localhost:5000/api` by default. Make sure the backend server is running.

## Technology Stack

- React 18
- react-draggable for drag functionality
- react-resizable for resizing
- HTML5 Video API for playback
