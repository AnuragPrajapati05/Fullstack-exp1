/**
 * PostStatistics.jsx
 * Displays live statistics: words, lines, reading time, hashtags, mentions, emojis.
 * Props:
 *   text {string}
 */
import './Preview.css'; // reuses stats-grid styles

// ── Emoji regex (broad Unicode range) ───────────────────────
const EMOJI_REGEX =
  /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu;

/**
 * Derive all post statistics from raw text.
 */
export function computeStats(text) {
  const trimmed      = text.trim();
  const words        = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
  const lines        = text ? text.split('\n').length : 0;
  const chars        = text.length;
  const hashtags     = (text.match(/#\w+/g) || []).length;
  const mentions     = (text.match(/@\w+/g) || []).length;
  const emojis       = (text.match(EMOJI_REGEX) || []).length;
  // Average reading speed: 200 words per minute
  const readingTimeSec = Math.ceil((words / 200) * 60);

  return { words, lines, chars, hashtags, mentions, emojis, readingTimeSec };
}

/** Format seconds → "< 1 sec", "5 sec", "1 min 20 sec" */
function formatReadingTime(sec) {
  if (sec < 1) return '< 1 sec';
  if (sec < 60) return `${sec} sec`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return s > 0 ? `${m}m ${s}s` : `${m} min`;
}

const STAT_DEFS = [
  { key: 'chars',          icon: '✏️',  label: 'Characters' },
  { key: 'words',          icon: '📝', label: 'Words'       },
  { key: 'lines',          icon: '📄', label: 'Lines'       },
  { key: 'readingTimeSec', icon: '⏱️',  label: 'Read Time', format: formatReadingTime },
  { key: 'hashtags',       icon: '#️⃣',  label: 'Hashtags'   },
  { key: 'mentions',       icon: '@',  label: 'Mentions'    },
  { key: 'emojis',         icon: '😊', label: 'Emojis'      },
];

export default function PostStatistics({ text }) {
  const stats = computeStats(text);

  return (
    <div className="stats-grid">
      {STAT_DEFS.map(({ key, icon, label, format }) => (
        <div key={key} className="stat-item">
          <div className="stat-icon">{icon}</div>
          <div className="stat-value">
            {format ? format(stats[key]) : stats[key]}
          </div>
          <div className="stat-label">{label}</div>
        </div>
      ))}
    </div>
  );
}
