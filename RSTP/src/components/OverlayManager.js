import React, { useState } from 'react';
import './OverlayManager.css';

const OverlayManager = ({ onAddOverlay }) => {
  const [type, setType] = useState('text');
  const [content, setContent] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      alert('Please enter content for the overlay');
      return;
    }

    if (type === 'image' && !isValidUrl(content)) {
      alert('Please enter a valid image URL');
      return;
    }

    const newOverlay = {
      type,
      content: content.trim(),
      position: { x: 50, y: 50 },
      size: type === 'text' ? { width: 200, height: 60 } : { width: 150, height: 150 },
    };

    onAddOverlay(newOverlay);
    setContent('');
    setShowForm(false);
  };

  const isValidUrl = (string) => {
    try {
      const url = new URL(string);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (_) {
      return false;
    }
  };

  return (
    <div className="overlay-manager">
      <div className="manager-header">
        <h2>Add Overlay</h2>
        <button
          className="toggle-button"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '−' : '+'}
        </button>
      </div>

      {showForm && (
        <form className="overlay-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="overlay-type">Overlay Type</label>
            <select
              id="overlay-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="form-select"
            >
              <option value="text">Text</option>
              <option value="image">Image (URL)</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="overlay-content">
              {type === 'text' ? 'Text Content' : 'Image URL'}
            </label>
            {type === 'text' ? (
              <input
                id="overlay-content"
                type="text"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Enter text for overlay"
                className="form-input"
                required
              />
            ) : (
              <input
                id="overlay-content"
                type="url"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="https://example.com/image.png"
                className="form-input"
                required
              />
            )}
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-button">
              Add Overlay
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setContent('');
              }}
              className="cancel-button"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default OverlayManager;
