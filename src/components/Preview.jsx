/**
 * Preview.jsx
 * Live preview card showing selected platforms, post text, image and meta.
 * Props:
 *   text              {string}
 *   selectedPlatforms {string[]}
 *   media             {{ url: string } | null}
 *   count             {number}
 *   limit             {number|null}
 *   isValid           {boolean}   – true when ready to publish
 */
import { PLATFORMS } from './PlatformSelector';
import './Preview.css';

// Platform id → badge class mapping
const BADGE_CLASSES = {
  twitter:   'twitter',
  linkedin:  'linkedin',
  facebook:  'facebook',
  instagram: 'instagram',
  threads:   'threads',
};

export default function Preview({ text, selectedPlatforms, media, count, limit, isValid }) {
  return (
    <div className="preview-card">
      {/* ── Platform badges ── */}
      <div className="preview-platforms">
        {selectedPlatforms.length > 0 ? (
          PLATFORMS.filter((p) => selectedPlatforms.includes(p.id)).map((p) => (
            <span key={p.id} className={`platform-badge ${BADGE_CLASSES[p.id]}`}>
              {p.icon} {p.name}
            </span>
          ))
        ) : (
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            No platform selected
          </span>
        )}
      </div>

      {/* ── Post content ── */}
      <div className="preview-text-box">
        {text ? (
          <TextWithHighlights text={text} />
        ) : (
          <span className="preview-placeholder">Your post will appear here…</span>
        )}
      </div>

      {/* ── Uploaded image ── */}
      {media && (
        <img
          className="preview-img"
          src={media.url}
          alt="Post attachment preview"
        />
      )}

      {/* ── Meta row ── */}
      <div className="preview-meta">
        <div className="preview-meta-item">
          <span>💬</span>
          <strong>{count}</strong> chars
        </div>

        {limit && (
          <div className="preview-meta-item">
            <span>📏</span>
            Limit: <strong>{limit}</strong>
          </div>
        )}

        <div className="preview-meta-item">
          {isValid ? '✅' : '⚠️'}
          <strong>{isValid ? 'Ready' : 'Not ready'}</strong>
        </div>
      </div>
    </div>
  );
}

/**
 * Renders post text with hashtags and mentions highlighted.
 */
function TextWithHighlights({ text }) {
  // Split on hashtags and mentions to highlight them
  const parts = text.split(/(#\w+|@\w+)/g);

  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('#')) {
          return (
            <span key={i} style={{ color: 'var(--primary)', fontWeight: 600 }}>
              {part}
            </span>
          );
        }
        if (part.startsWith('@')) {
          return (
            <span key={i} style={{ color: 'var(--accent)', fontWeight: 600 }}>
              {part}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
