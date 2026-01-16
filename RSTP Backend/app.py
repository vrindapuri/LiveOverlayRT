from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson import ObjectId
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)

# MongoDB connection
MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/')
DATABASE_NAME = 'rtsp_overlay'

try:
    client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
    # Test connection
    client.server_info()
    print(f"✓ Connected to MongoDB at {MONGO_URI}")
except Exception as e:
    print(f"✗ MongoDB connection error: {e}")
    print("Make sure MongoDB is running: mongod or 'net start MongoDB' (Windows)")
    # Continue anyway - connection will be retried on first operation

db = client[DATABASE_NAME]
overlays_collection = db['overlays']

def serialize_overlay(overlay):
    """Convert MongoDB document to JSON-serializable format"""
    overlay['_id'] = str(overlay['_id'])
    return overlay

@app.route('/api/overlays', methods=['GET'])
def get_overlays():
    """Get all overlays"""
    try:
        overlays = list(overlays_collection.find())
        return jsonify([serialize_overlay(overlay) for overlay in overlays]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/overlays', methods=['POST'])
def create_overlay():
    """Create a new overlay"""
    try:
        data = request.json
        overlay = {
            'type': data.get('type'),  # 'text' or 'image'
            'content': data.get('content'),  # text content or image URL
            'position': data.get('position', {'x': 0, 'y': 0}),
            'size': data.get('size', {'width': 100, 'height': 50}),
            'created_at': datetime.utcnow().isoformat(),
            'updated_at': datetime.utcnow().isoformat()
        }
        result = overlays_collection.insert_one(overlay)
        overlay['_id'] = str(result.inserted_id)
        return jsonify(overlay), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/overlays/<overlay_id>', methods=['GET'])
def get_overlay(overlay_id):
    """Get a specific overlay by ID"""
    try:
        overlay = overlays_collection.find_one({'_id': ObjectId(overlay_id)})
        if not overlay:
            return jsonify({'error': 'Overlay not found'}), 404
        return jsonify(serialize_overlay(overlay)), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/overlays/<overlay_id>', methods=['PUT'])
def update_overlay(overlay_id):
    """Update an existing overlay"""
    try:
        data = request.json
        update_data = {
            'updated_at': datetime.utcnow().isoformat()
        }
        
        if 'type' in data:
            update_data['type'] = data['type']
        if 'content' in data:
            update_data['content'] = data['content']
        if 'position' in data:
            update_data['position'] = data['position']
        if 'size' in data:
            update_data['size'] = data['size']
        
        result = overlays_collection.update_one(
            {'_id': ObjectId(overlay_id)},
            {'$set': update_data}
        )
        
        if result.matched_count == 0:
            return jsonify({'error': 'Overlay not found'}), 404
        
        overlay = overlays_collection.find_one({'_id': ObjectId(overlay_id)})
        return jsonify(serialize_overlay(overlay)), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/overlays/<overlay_id>', methods=['DELETE'])
def delete_overlay(overlay_id):
    """Delete an overlay"""
    try:
        result = overlays_collection.delete_one({'_id': ObjectId(overlay_id)})
        if result.deleted_count == 0:
            return jsonify({'error': 'Overlay not found'}), 404
        return jsonify({'message': 'Overlay deleted successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    try:
        # Test MongoDB connection
        client.server_info()
        return jsonify({
            'status': 'healthy',
            'mongodb': 'connected'
        }), 200
    except Exception as e:
        return jsonify({
            'status': 'unhealthy',
            'mongodb': 'disconnected',
            'error': str(e)
        }), 503

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
