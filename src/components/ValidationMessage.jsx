/**
 * ValidationMessage.jsx
 * Shows the global validation status pill + any specific warnings/errors.
 * Props:
 *   count            {number}
 *   limit            {number|null}
 *   selectedPlatforms {string[]}
 *   hashtagCount     {number}
 *   mentionCount     {number}
 */
import './ValidationMessage.css';

// ── Per-platform hashtag limits ──────────────────────────────
const HASHTAG_LIMITS = {
  twitter:   10,
  instagram: 30,
};

export default function ValidationMessage({
  count,
  limit,
  selectedPlatforms,
  hashtagCount,
}) {
  const messages = []; // {type: 'warning'|'error', text: string}

  // Nothing to validate when no platforms selected
  if (selectedPlatforms.length === 0) {
    return (
      <div className="validation-wrap">
        <div className="status-pill idle">
          <span className="status-icon">💬</span>
          <span className="status-text">Select a platform to start</span>
        </div>
      </div>
    );
  }

  // ── Character limit check ────────────────────────────────
  let overLimit = false;
  if (limit && count > limit) {
    overLimit = true;
    messages.push({
      type: 'error',
      text: `Character limit exceeded by ${count - limit} characters (limit: ${limit})`,
    });
  }

  // ── Hashtag checks per platform ──────────────────────────
  selectedPlatforms.forEach((p) => {
    const maxTags = HASHTAG_LIMITS[p];
    if (maxTags && hashtagCount > maxTags) {
      messages.push({
        type: 'warning',
        text: `${capitalize(p)}: max ${maxTags} hashtags allowed (you have ${hashtagCount})`,
      });
    }
  });

  // ── Derive overall status ────────────────────────────────
  const hasErrors   = messages.some((m) => m.type === 'error');
  const hasWarnings = messages.some((m) => m.type === 'warning');

  let pillClass, pillIcon, pillText;

  if (count === 0) {
    pillClass = 'idle';
    pillIcon  = '✏️';
    pillText  = 'Start typing your post';
  } else if (hasErrors) {
    pillClass = 'danger';
    pillIcon  = '❌';
    pillText  = 'Character Limit Exceeded';
  } else if (hasWarnings) {
    pillClass = 'warning';
    pillIcon  = '⚠️';
    pillText  = 'Warning – review your post';
  } else {
    pillClass = 'success';
    pillIcon  = '✅';
    pillText  = 'Ready to Publish';
  }

  return (
    <div className="validation-wrap">
      {/* ── Status pill ── */}
      <div className={`status-pill ${pillClass}`}>
        <span className="status-icon">{pillIcon}</span>
        <span className="status-text">{pillText}</span>
      </div>

      {/* ── Individual messages ── */}
      {messages.length > 0 && (
        <ul className="val-messages">
          {messages.map((msg, idx) => (
            <li key={idx} className={`val-msg ${msg.type}`}>
              <span className="val-msg-icon">
                {msg.type === 'error' ? '🚫' : '⚠️'}
              </span>
              {msg.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ── Utility ──────────────────────────────────────────────────
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
