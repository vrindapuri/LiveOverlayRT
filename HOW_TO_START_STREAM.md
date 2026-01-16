# How to Start a Stream - Quick Guide

## Simple Steps

1. **Enter a Video URL** in the input field at the top
2. **Click "Start Stream"** button
3. **Video will play** in the player below

## What URLs Work?

### ✅ Option 1: MP4 URLs (Easiest for Testing)

These work immediately without any setup:

```
https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4
```

```
https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4
```

### ✅ Option 2: HLS Streams (.m3u8)

These also work directly in browsers:

```
https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8
```

```
https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8
```

### ⚠️ Option 3: RTSP URLs (Requires Conversion)

**RTSP URLs DON'T work directly in browsers!** You need to convert them first.

#### Method A: Use RTSP.me (Easiest)
1. Go to https://rtsp.me/
2. Enter your RTSP URL (e.g., `rtsp://your-camera-ip:554/stream`)
3. Get the converted HLS/WebRTC URL
4. Use that converted URL in the app

#### Method B: Use FFmpeg to Convert
```bash
ffmpeg -i rtsp://your-stream-url \
  -c copy \
  -f hls \
  -hls_time 2 \
  -hls_list_size 3 \
  -hls_flags delete_segments \
  stream.m3u8
```
Then serve the `.m3u8` file via a web server.

## Quick Test

**Try this right now:**

1. Copy this URL:
   ```
   https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4
   ```

2. Paste it into the input field

3. Click "Start Stream"

4. Video should start playing! 🎉

## Troubleshooting

### Video Won't Play?

**Check:**
- ✅ URL is valid and accessible
- ✅ URL starts with `http://` or `https://`
- ✅ For RTSP: Use converted URL (HLS/MP4) instead
- ✅ Check browser console (F12) for errors

### RTSP URL Not Working?

**This is normal!** Browsers can't play RTSP directly. You must:
- Convert RTSP to HLS/MP4 first, OR
- Use RTSP.me service, OR
- Use an MP4/HLS URL for testing

### Still Having Issues?

1. Open browser console (F12)
2. Look for error messages
3. Try a different test URL from above
4. Make sure the URL is publicly accessible (not behind firewall)

## Example URLs to Test

### Working MP4:
- `https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4`
- `https://www.learningcontainer.com/wp-content/uploads/2020/05/sample-mp4-file.mp4`

### Working HLS:
- `https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8`
- `https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8`

### RTSP (Need Conversion):
- `rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4`
  - Convert this using RTSP.me first!
