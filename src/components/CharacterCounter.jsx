/**
 * CharacterCounter.jsx
 * Displays live character count with a progress bar AND an SVG circle.
 * Props:
 *   count   {number} – current character count
 *   limit   {number} – character limit for the active platforms
 */
import './CharacterCounter.css';

// ── Helper: derive colour class from percentage ──────────────
function getColorClass(pct) {
  if (pct >= 100) return 'red';
  if (pct >= 80)  return 'orange';
  return 'green';
}

// ── SVG circle radius constants ──────────────────────────────
const RADIUS      = 28;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function CharacterCounter({ count, limit }) {
  // When no platform is selected, limit is null/0
  const hasLimit  = limit > 0;
  const rawPct    = hasLimit ? (count / limit) * 100 : 0;
  const pct       = Math.min(rawPct, 100); // cap at 100 for visual
  const color     = getColorClass(rawPct);

  // How much of the circle is filled
  const dashOffset = CIRCUMFERENCE - (pct / 100) * CIRCUMFERENCE;

  const remaining = hasLimit ? limit - count : null;

  return (
    <div className="char-counter">
      {/* ── Top row: label / progress / numbers ── */}
      <div className="counter-row">
        <span className="counter-label">Characters</span>

        <div className="progress-track">
          <div
            className={`progress-fill ${color}`}
            style={{ width: `${pct}%` }}
          />
        </div>

        <span className={`counter-numbers ${color}`}>
          {count} / {hasLimit ? limit : '—'}
        </span>
      </div>

      {/* ── SVG Circle progress ── */}
      {hasLimit && (
        <div className="circle-progress-wrap">
          <div className="circle-progress">
            <svg width="70" height="70" viewBox="0 0 70 70">
              {/* Background ring */}
              <circle
                className="circle-bg"
                cx="35"
                cy="35"
                r={RADIUS}
              />
              {/* Foreground ring */}
              <circle
                className={`circle-ring ${color}`}
                cx="35"
                cy="35"
                r={RADIUS}
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
              />
            </svg>

            {/* Overlay text */}
            <div className="circle-text">
              <span className={`circle-pct ${color}`}>
                {Math.round(pct)}%
              </span>
              <span className="circle-sub">used</span>
            </div>
          </div>
        </div>
      )}

      {/* ── Remaining characters note ── */}
      {hasLimit && remaining !== null && (
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'right' }}>
          {remaining >= 0
            ? `${remaining} characters remaining`
            : `${Math.abs(remaining)} characters over limit`}
        </p>
      )}
    </div>
  );
}
