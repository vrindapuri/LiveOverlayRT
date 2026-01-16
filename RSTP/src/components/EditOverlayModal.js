import React, { useState, useEffect } from 'react';
import './EditOverlayModal.css';

const EditOverlayModal = ({ isOpen, onClose, onUpdate, overlay }) => {
  const [type, setType] = useState('text');
  const [content, setContent] = useState('');
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState({ width: 100, height: 50 });

  useEffect(() => {
    if (overlay) {
      setType(overlay.type || 'text');
      setContent(overlay.content || '');
      setPosition(overlay.position || { x: 0, y: 0 });
      setSize(overlay.size || { width: 100, height: 50 });
    }
  }, [overlay]);

  if (!isOpen || !overlay) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const isValidUrl = (string) => {
    try {
      const url = new URL(string);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (_) {
      return false;
    }
  };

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

    onUpdate({
      type,
      content: content.trim(),
      position: {
        x: parseInt(position.x) || 0,
        y: parseInt(position.y) || 0,
      },
      size: {
        width: parseInt(size.width) || 100,
        height: parseInt(size.height) || 50,
      },
    });
  };

  return (
    <div className="edit-modal-backdrop" onClick={handleBackdropClick}>
      <div className="edit-modal-container">
        <div className="edit-modal-content">
          <div className="modal-header">
            <h3 className="modal-title">Edit Overlay</h3>
            <button className="modal-close-button" onClick={onClose} aria-label="Close">
              ×
            </button>
          </div>
          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Type</label>
              <select
                className="form-select"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="text">Text</option>
                <option value="image">Image</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                {type === 'text' ? 'Text Content' : 'Image URL'}
              </label>
              <input
                type="text"
                className="form-input"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={type === 'text' ? 'Enter text...' : 'https://example.com/image.jpg'}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Position X</label>
                <input
                  type="number"
                  className="form-input"
                  value={position.x}
                  onChange={(e) => setPosition({ ...position, x: e.target.value })}
                  min="0"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Position Y</label>
                <input
                  type="number"
                  className="form-input"
                  value={position.y}
                  onChange={(e) => setPosition({ ...position, y: e.target.value })}
                  min="0"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Width</label>
                <input
                  type="number"
                  className="form-input"
                  value={size.width}
                  onChange={(e) => setSize({ ...size, width: e.target.value })}
                  min="50"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Height</label>
                <input
                  type="number"
                  className="form-input"
                  value={size.height}
                  onChange={(e) => setSize({ ...size, height: e.target.value })}
                  min="30"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="form-button form-button-cancel" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="form-button form-button-submit">
                Update Overlay
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditOverlayModal;
