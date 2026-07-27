/**
 * MediaUpload.jsx
 * Drag-and-drop + browse file upload with image preview.
 * Props:
 *   media     {{ file: File, url: string } | null}
 *   onUpload  {(media: { file, url }) => void}
 *   onRemove  {() => void}
 */
import { useRef, useState } from 'react';
import './MediaUpload.css';

const ACCEPTED = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];
const ACCEPTED_EXT = '.png,.jpg,.jpeg,.gif,.webp';

export default function MediaUpload({ media, onUpload, onRemove }) {
  const inputRef    = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError]       = useState('');

  // ── Process a dropped / selected File ─────────────────────
  function processFile(file) {
    if (!file) return;

    if (!ACCEPTED.includes(file.type)) {
      setError('Unsupported file type. Please upload PNG, JPG, JPEG, or GIF.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('File too large. Maximum size is 10 MB.');
      return;
    }

    setError('');
    const url = URL.createObjectURL(file);
    onUpload({ file, url });
  }

  // ── Drag handlers ─────────────────────────────────────────
  function handleDragOver(e) {
    e.preventDefault();
    setDragOver(true);
  }

  function handleDragLeave() {
    setDragOver(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  }

  // ── Input change ──────────────────────────────────────────
  function handleChange(e) {
    processFile(e.target.files[0]);
    // Reset value so same file can be re-selected
    e.target.value = '';
  }

  // ── If a media file is already uploaded ──────────────────
  if (media) {
    return (
      <div className="media-preview">
        <img
          className="media-img"
          src={media.url}
          alt="Uploaded media preview"
        />
        <div className="media-info">
          <span className="media-filename">📎 {media.file.name}</span>
          <button
            className="media-remove"
            onClick={onRemove}
            aria-label="Remove uploaded image"
            title="Remove image"
          >
            ✕
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* ── Drop zone ── */}
      <div
        className={`drop-zone${dragOver ? ' drag-over' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        role="button"
        tabIndex={0}
        aria-label="Upload image area"
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
      >
        {/* Hidden file input */}
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_EXT}
          onChange={handleChange}
          aria-label="Choose file"
          tabIndex={-1}
        />

        <div className="drop-icon">🖼️</div>
        <p className="drop-title">Drag & drop your image here</p>
        <p className="drop-sub">
          or{' '}
          <span
            role="button"
            tabIndex={0}
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
          >
            Browse files
          </span>
        </p>

        <div className="drop-formats">
          {['PNG', 'JPG', 'JPEG', 'GIF'].map((f) => (
            <span key={f} className="format-tag">{f}</span>
          ))}
        </div>
      </div>

      {/* ── Error message ── */}
      {error && (
        <p style={{ marginTop: '8px', fontSize: '0.78rem', color: 'var(--danger)' }}>
          ⚠️ {error}
        </p>
      )}
    </div>
  );
}
