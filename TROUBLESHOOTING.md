# Troubleshooting: "Failed to create overlay" Error

## What This Error Means

The error **"Failed to create overlay"** appears when the frontend cannot communicate with the backend API to save an overlay. This is typically caused by one of these issues:

## Common Causes & Solutions

### 1. Backend Server Not Running ⚠️ (Most Common)

**Problem:** The Flask backend isn't running on port 5000.

**Solution:**
```bash
# Open a terminal and navigate to backend folder
cd "RSTP Backend"

# Install dependencies (if not done)
pip install -r requirements.txt

# Start the server
python app.py
```

You should see:
```
 * Running on http://0.0.0.0:5000
✓ Connected to MongoDB at mongodb://localhost:27017/
```

### 2. MongoDB Not Running ⚠️

**Problem:** MongoDB service isn't started.

**Solution:**

**Windows:**
```bash
net start MongoDB
```

**macOS (Homebrew):**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
# or
sudo service mongod start
```

**Verify MongoDB is running:**
```bash
# Try connecting
mongosh
# or
mongo
```

### 3. Port Already in Use

**Problem:** Another application is using port 5000.

**Solution:**
- Find what's using port 5000 and stop it, OR
- Change the port in `RSTP Backend/app.py`:
  ```python
  app.run(debug=True, host='0.0.0.0', port=5001)  # Change to 5001
  ```
- Update frontend `RSTP/src/App.js`:
  ```javascript
  const API_BASE_URL = 'http://localhost:5001/api';  // Match the new port
  ```

### 4. CORS Issues

**Problem:** Browser blocking cross-origin requests.

**Solution:** The backend already has CORS enabled. If issues persist:
- Make sure you're accessing frontend at `http://localhost:3000`
- Check browser console for CORS errors
- Verify `flask-cors` is installed: `pip install flask-cors`

### 5. Network/Firewall Issues

**Problem:** Firewall blocking localhost connections.

**Solution:**
- Temporarily disable firewall to test
- Check Windows Firewall settings
- Ensure localhost (127.0.0.1) isn't blocked

## Quick Diagnostic Steps

### Step 1: Check Backend Health
Open browser and visit: `http://localhost:5000/api/health`

**Expected response:**
```json
{
  "status": "healthy",
  "mongodb": "connected"
}
```

**If you get an error:**
- Backend not running → Start it
- MongoDB not connected → Start MongoDB
- Connection refused → Check port/firewall

### Step 2: Check Browser Console
1. Open browser DevTools (F12)
2. Go to Console tab
3. Try adding an overlay
4. Look for error messages

**Common console errors:**
- `Failed to fetch` → Backend not running
- `NetworkError` → Connection issue
- `CORS error` → CORS configuration issue

### Step 3: Check Backend Logs
Look at the terminal where you ran `python app.py`:
- Any error messages?
- Is it showing request logs when you try to create overlay?

## Testing the Connection

### Test Backend API Directly:
```bash
# Using curl (if available)
curl http://localhost:5000/api/health

# Using PowerShell (Windows)
Invoke-WebRequest -Uri http://localhost:5000/api/health

# Using browser
# Just visit: http://localhost:5000/api/health
```

### Test Creating Overlay via API:
```bash
# PowerShell example
$body = @{
    type = "text"
    content = "Test Overlay"
    position = @{ x = 50; y = 50 }
    size = @{ width = 200; height = 60 }
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:5000/api/overlays -Method POST -Body $body -ContentType "application/json"
```

## Still Not Working?

1. **Check all services are running:**
   - ✅ Backend: `http://localhost:5000/api/health` returns success
   - ✅ Frontend: `http://localhost:3000` loads
   - ✅ MongoDB: `mongosh` connects successfully

2. **Check browser console** for detailed error messages

3. **Check backend terminal** for error logs

4. **Verify file paths** - Make sure you're in the correct directories

5. **Restart everything:**
   - Stop backend (Ctrl+C)
   - Stop frontend (Ctrl+C)
   - Restart MongoDB
   - Start backend
   - Start frontend

## Need More Help?

Check the error message in the browser alert - it now shows more details about what went wrong!
