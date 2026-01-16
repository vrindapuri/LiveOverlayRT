import React, { useState, useEffect, useRef } from 'react';
import VideoPlayer from './components/VideoPlayer';
import OverlayManager from './components/OverlayManager';
import OverlayList from './components/OverlayList';
import ConfirmModal from './components/ConfirmModal';
import EditOverlayModal from './components/EditOverlayModal';
import './App.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [overlays, setOverlays] = useState([]);
  const [rtspUrl, setRtspUrl] = useState('');
  const [streamUrl, setStreamUrl] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const videoContainerRef = useRef(null);
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    overlayId: null,
  });
  const [editModal, setEditModal] = useState({
    isOpen: false,
    overlay: null,
  });

  // Load overlays from backend
  useEffect(() => {
    fetchOverlays();
  }, []);

  const fetchOverlays = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/overlays`);
      if (!response.ok) {
        console.error('Failed to fetch overlays:', response.status, response.statusText);
        return;
      }
      const data = await response.json();
      setOverlays(data);
    } catch (error) {
      console.error('Error fetching overlays:', error);
      console.error('Make sure the backend is running on http://localhost:5000');
    }
  };

  const handleStartStream = () => {
    if (rtspUrl.trim()) {
      // For RTSP streams, we need to convert to HLS or use a proxy
      // For demo purposes, we'll use the RTSP URL directly with a player that supports it
      // In production, you'd use a service like RTSP.me or set up an HLS conversion
      setStreamUrl(rtspUrl);
      setIsPlaying(true);
    } else {
      alert('Please enter an RTSP URL');
    }
  };

  const handleAddOverlay = async (overlayData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/overlays`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(overlayData),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
      }
      
      const newOverlay = await response.json();
      setOverlays([...overlays, newOverlay]);
    } catch (error) {
      console.error('Error creating overlay:', error);
      const errorMessage = error.message || 'Failed to create overlay';
      alert(`Failed to create overlay: ${errorMessage}\n\nMake sure:\n1. Backend is running on http://localhost:5000\n2. MongoDB is running\n3. Check browser console for details`);
    }
  };

  const handleUpdateOverlay = async (id, updates) => {
    try {
      const response = await fetch(`${API_BASE_URL}/overlays/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
      }
      
      const updatedOverlay = await response.json();
      setOverlays(overlays.map(o => o._id === id ? updatedOverlay : o));
    } catch (error) {
      console.error('Error updating overlay:', error);
      alert(`Failed to update overlay: ${error.message || 'Unknown error'}`);
    }
  };

  const handleDeleteClick = (id) => {
    setConfirmModal({
      isOpen: true,
      overlayId: id,
    });
  };

  const handleDeleteConfirm = async () => {
    const id = confirmModal.overlayId;
    setConfirmModal({ isOpen: false, overlayId: null });
    
    try {
      await fetch(`${API_BASE_URL}/overlays/${id}`, {
        method: 'DELETE',
      });
      setOverlays(overlays.filter(o => o._id !== id));
    } catch (error) {
      console.error('Error deleting overlay:', error);
      alert('Failed to delete overlay');
    }
  };

  const handleDeleteCancel = () => {
    setConfirmModal({ isOpen: false, overlayId: null });
  };

  const handleEditClick = (overlay) => {
    setEditModal({
      isOpen: true,
      overlay: overlay,
    });
  };

  const handleEditClose = () => {
    setEditModal({ isOpen: false, overlay: null });
  };

  const handleEditUpdate = async (updates) => {
    const id = editModal.overlay._id;
    setEditModal({ isOpen: false, overlay: null });
    
    try {
      const response = await fetch(`${API_BASE_URL}/overlays/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
      }
      
      const updatedOverlay = await response.json();
      setOverlays(overlays.map(o => o._id === id ? updatedOverlay : o));
    } catch (error) {
      console.error('Error updating overlay:', error);
      alert(`Failed to update overlay: ${error.message || 'Unknown error'}`);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>RTSP Livestream Overlay Manager</h1>
      </header>
      
      <div className="app-container">
        <div className="main-content">
          <div className="stream-section">
            <div className="stream-controls">
              <input
                type="text"
                placeholder="Enter video URL (MP4, HLS, or RTSP - see note below)"
                value={rtspUrl}
                onChange={(e) => setRtspUrl(e.target.value)}
                className="rtsp-input"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleStartStream();
                  }
                }}
              />
              <button onClick={handleStartStream} className="play-button">
                Start Stream
              </button>
            </div>
            
            <div className="video-container" ref={videoContainerRef}>
              <VideoPlayer
                streamUrl={streamUrl}
                isPlaying={isPlaying}
                overlays={overlays}
                onOverlayUpdate={handleUpdateOverlay}
                containerRef={videoContainerRef}
              />
            </div>
          </div>

          <div className="overlay-section">
            <OverlayManager onAddOverlay={handleAddOverlay} />
            <OverlayList
              overlays={overlays}
              onDeleteOverlay={handleDeleteClick}
              onUpdateOverlay={handleUpdateOverlay}
              onEditClick={handleEditClick}
            />
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        title="Delete Overlay"
        message="Are you sure you want to delete this overlay? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
      />

      <EditOverlayModal
        isOpen={editModal.isOpen}
        onClose={handleEditClose}
        onUpdate={handleEditUpdate}
        overlay={editModal.overlay}
      />
    </div>
  );
}

export default App;
