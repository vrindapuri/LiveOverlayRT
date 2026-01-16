# RTSP Overlay Backend

Flask backend API for managing video overlays.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Make sure MongoDB is running locally or update the MONGO_URI in `.env`

3. Run the server:
```bash
python app.py
```

The API will be available at `http://localhost:5000`

## API Endpoints

- `GET /api/overlays` - Get all overlays
- `POST /api/overlays` - Create a new overlay
- `GET /api/overlays/<id>` - Get a specific overlay
- `PUT /api/overlays/<id>` - Update an overlay
- `DELETE /api/overlays/<id>` - Delete an overlay
- `GET /api/health` - Health check

## Overlay Schema

```json
{
  "type": "text" | "image",
  "content": "string (text or image URL)",
  "position": {"x": number, "y": number},
  "size": {"width": number, "height": number}
}
```
