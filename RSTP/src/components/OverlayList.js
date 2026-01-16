import React from 'react';
import './OverlayList.css';

const OverlayList = ({ overlays, onDeleteOverlay, onUpdateOverlay, onEditClick }) => {
  if (overlays.length === 0) {
    return (
      <div className="overlay-list">
        <div className="list-header">
          <h2>Overlays</h2>
          <span className="overlay-count">0</span>
        </div>
        <div className="empty-state">
          <p>No overlays yet. Add one to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overlay-list">
      <div className="list-header">
        <h2>Overlays</h2>
        <span className="overlay-count">{overlays.length}</span>
      </div>
      <div className="overlay-items">
        {overlays.map((overlay) => (
          <div key={overlay._id} className="overlay-card">
            <div className="card-header">
              <span className={`overlay-type-badge ${overlay.type}`}>
                {overlay.type}
              </span>
              <div className="card-actions">
                <button
                  className="edit-button"
                  onClick={() => onEditClick(overlay)}
                  title="Edit overlay"
                >
                  ✎
                </button>
                <button
                  className="delete-button"
                  onClick={() => onDeleteOverlay(overlay._id)}
                  title="Delete overlay"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="card-content">
              {overlay.type === 'text' ? (
                <div className="content-preview text-preview">
                  {overlay.content}
                </div>
              ) : (
                <div className="content-preview image-preview">
                  <img
                    src={overlay.content}
                    alt="Preview"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = '<div class="preview-error">Invalid image URL</div>';
                    }}
                  />
                </div>
              )}
            </div>
            <div className="card-info">
              <div className="info-item">
                <span className="info-label">Position:</span>
                <span className="info-value">
                  ({Math.round(overlay.position.x)}, {Math.round(overlay.position.y)})
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Size:</span>
                <span className="info-value">
                  {Math.round(overlay.size.width)} × {Math.round(overlay.size.height)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OverlayList;
