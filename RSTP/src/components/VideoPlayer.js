import React, { useRef, useEffect } from 'react';
import Draggable from 'react-draggable';
import { Resizable } from 'react-resizable';
import 'react-resizable/css/styles.css';
import './VideoPlayer.css';

const VideoPlayer = ({ streamUrl, isPlaying, overlays, onOverlayUpdate, containerRef }) => {
  const videoRef = useRef(null);
  const containerBoundsRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && streamUrl && isPlaying) {
      // For RTSP streams, we'll use a video player that supports it
      // In production, you'd convert RTSP to HLS or use WebRTC
      // For now, we'll try to play it directly (may need conversion service)
      videoRef.current.src = streamUrl;
      videoRef.current.play().catch(err => {
        console.error('Error playing video:', err);
        alert('Unable to play stream. Please ensure the RTSP URL is valid and accessible, or use an HLS/MP4 URL for direct playback.');
      });
    }
  }, [streamUrl, isPlaying]);

  useEffect(() => {
    const updateBounds = () => {
      const screenElement = videoRef.current?.parentElement;
      if (screenElement) {
        containerBoundsRef.current = {
          width: screenElement.offsetWidth,
          height: screenElement.offsetHeight,
        };
      } else if (containerRef.current) {
        containerBoundsRef.current = {
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        };
      }
    };
    updateBounds();
    window.addEventListener('resize', updateBounds);
    return () => window.removeEventListener('resize', updateBounds);
  }, [containerRef, streamUrl, isPlaying]);

  const handleDragStop = (overlayId, data) => {
    const screenElement = videoRef.current?.parentElement;
    const bounds = screenElement ? {
      width: screenElement.offsetWidth,
      height: screenElement.offsetHeight
    } : containerBoundsRef.current || { width: 800, height: 450 };
    
    if (!bounds) return;

    const x = Math.max(0, Math.min(data.x, bounds.width - 100));
    const y = Math.max(0, Math.min(data.y, bounds.height - 50));

    onOverlayUpdate(overlayId, {
      position: { x, y },
    });
  };

  const handleResize = (overlayId, size) => {
    const screenElement = videoRef.current?.parentElement;
    const bounds = screenElement ? {
      width: screenElement.offsetWidth,
      height: screenElement.offsetHeight
    } : containerBoundsRef.current || { width: 800, height: 450 };
    
    const constrainedWidth = Math.min(size.width, bounds.width);
    const constrainedHeight = Math.min(size.height, bounds.height);
    
    onOverlayUpdate(overlayId, {
      size: { width: constrainedWidth, height: constrainedHeight },
    });
  };

  const renderOverlay = (overlay) => {
    const { _id, type, content, position, size } = overlay;
    // Get bounds from tv-screen instead of container
    const screenElement = videoRef.current?.parentElement;
    const bounds = screenElement ? {
      width: screenElement.offsetWidth,
      height: screenElement.offsetHeight
    } : containerBoundsRef.current || { width: 800, height: 450 };

    return (
      <Draggable
        key={_id}
        position={position}
        onStop={(e, data) => handleDragStop(_id, data)}
        bounds="parent"
      >
        <div>
          <Resizable
            width={size.width}
            height={size.height}
            onResize={(e, { size: newSize }) => handleResize(_id, newSize)}
            minConstraints={[50, 30]}
            maxConstraints={[bounds.width, bounds.height]}
          >
            <div
              className={`overlay-item overlay-${type}`}
              style={{
                width: size.width,
                height: size.height,
              }}
            >
              {type === 'text' ? (
                <div className="overlay-text">{content}</div>
              ) : (
                <img
                  src={content}
                  alt="Overlay"
                  className="overlay-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<div class="overlay-error">Image not found</div>';
                  }}
                />
              )}
              <div className="overlay-handle">⋮⋮</div>
            </div>
          </Resizable>
        </div>
      </Draggable>
    );
  };

  return (
    <div className="video-player-container">
      <div className="tv-frame">
        <div className="tv-screen">
          {streamUrl && isPlaying ? (
            <>
              <video
                ref={videoRef}
                className="video-element"
                controls
                playsInline
                muted={false}
              />
              <div className="overlays-layer">
                {overlays.map(renderOverlay)}
              </div>
            </>
          ) : (
            <div className="video-placeholder">
              <div className="placeholder-content">
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
                <p>Enter a video URL and click "Start Stream" to begin</p>
                <p className="placeholder-hint">
                  <strong>Quick Test:</strong> Try this MP4 URL:<br/>
                  <code style={{fontSize: '0.8rem', color: '#00d4ff'}}>
                    https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4
                  </code>
                </p>
                <p className="placeholder-hint" style={{marginTop: '0.5rem', fontSize: '0.75rem'}}>
                  <strong>Note:</strong> RTSP URLs need conversion (use RTSP.me or convert to HLS/MP4)
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="tv-stand"></div>
    </div>
  );
};

export default VideoPlayer;
