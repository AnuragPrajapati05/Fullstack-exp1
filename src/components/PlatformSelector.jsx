/**
 * PlatformSelector.jsx
 * Renders clickable checkbox cards for each social media platform.
 * Props:
 *   selected  {string[]}                  – array of selected platform ids
 *   onChange  {(platforms: string[]) => void}
 */
import './PlatformSelector.css';

// ── Platform definitions ─────────────────────────────────────
export const PLATFORMS = [
  { id: 'twitter',   name: 'X (Twitter)', icon: '🐦', limit: 280    },
  { id: 'linkedin',  name: 'LinkedIn',    icon: '💼', limit: 3000   },
  { id: 'facebook',  name: 'Facebook',    icon: '📘', limit: 63206  },
  { id: 'instagram', name: 'Instagram',   icon: '📸', limit: 2200   },
  { id: 'threads',   name: 'Threads',     icon: '🧵', limit: 500    },
];

/**
 * Returns the effective (smallest) character limit from selected platforms.
 * Returns null if nothing is selected.
 */
export function getEffectiveLimit(selected) {
  if (!selected.length) return null;
  const limits = PLATFORMS.filter((p) => selected.includes(p.id)).map((p) => p.limit);
  return Math.min(...limits);
}

/** Format a large number with k/M suffix for readability */
function formatLimit(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k chars`;
  return `${n} chars`;
}

export default function PlatformSelector({ selected, onChange }) {
  // Toggle a single platform on/off
  function handleToggle(id) {
    if (selected.includes(id)) {
      onChange(selected.filter((p) => p !== id));
    } else {
      onChange([...selected, id]);
    }
  }

  return (
    <div className="platform-grid">
      {PLATFORMS.map((platform) => {
        const isSelected = selected.includes(platform.id);

        return (
          <div
            key={platform.id}
            role="checkbox"
            aria-checked={isSelected}
            tabIndex={0}
            className={`platform-card${isSelected ? ' selected' : ''}`}
            data-platform={platform.id}
            onClick={() => handleToggle(platform.id)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleToggle(platform.id)}
          >
            {/* Check mark badge (visible only when selected) */}
            <span className="check-badge" aria-hidden="true">✓</span>

            {/* Platform icon */}
            <span className="platform-icon" role="img" aria-label={platform.name}>
              {platform.icon}
            </span>

            {/* Platform name */}
            <span className="platform-name">{platform.name}</span>

            {/* Character limit pill */}
            <span className="platform-limit">{formatLimit(platform.limit)}</span>
          </div>
        );
      })}
    </div>
  );
}
