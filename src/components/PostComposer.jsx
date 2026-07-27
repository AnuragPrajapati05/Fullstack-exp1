/**
 * PostComposer.jsx
 * The main textarea area for writing a post.
 * Also includes an emoji picker and auto-save draft indicator.
 *
 * Props:
 *   text      {string}
 *   onChange  {(text: string) => void}
 *   isDraft   {boolean}
 */
import { useRef, useState, useEffect } from 'react';
import './PostComposer.css';

// ── Emoji set for the quick-picker ──────────────────────────
const QUICK_EMOJIS = [
  '😀','😂','🥰','😎','🤔','👍','🎉','🔥',
  '💡','✨','🚀','💪','❤️','👏','🙌','💯',
  '🌟','📢','🎯','💼','📊','🏆','🌈','👀',
  '🤝','💬','📱','🌍','⚡','🎨','🛠️','📌',
];

export default function PostComposer({ text, onChange, isDraft }) {
  const textareaRef       = useRef(null);
  const [showEmoji, setShowEmoji] = useState(false);

  // ── Close emoji picker when clicking outside ─────────────
  useEffect(() => {
    function handleClickOutside(e) {
      // If click target is not inside the emoji picker or emoji button, close
      if (showEmoji && !e.target.closest('.emoji-picker') && !e.target.closest('.emoji-btn')) {
        setShowEmoji(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showEmoji]);

  // ── Insert emoji at cursor position ─────────────────────
  function insertEmoji(emoji) {
    const el    = textareaRef.current;
    const start = el.selectionStart;
    const end   = el.selectionEnd;
    const newText = text.slice(0, start) + emoji + text.slice(end);
    onChange(newText);

    // Restore cursor position after emoji insertion
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + emoji.length, start + emoji.length);
    });
  }

  return (
    <div className="composer-textarea-wrap">
      {/* ── Textarea ── */}
      <textarea
        ref={textareaRef}
        className="composer-textarea"
        value={text}
        onChange={(e) => onChange(e.target.value)}
        placeholder="What's on your mind? Share something with the world… ✨"
        aria-label="Post content"
        spellCheck
        rows={7}
      />

      {/* ── Emoji toggle button ── */}
      <button
        className="emoji-btn"
        onClick={() => setShowEmoji((v) => !v)}
        title="Insert emoji"
        aria-label="Open emoji picker"
        type="button"
      >
        😊
      </button>

      {/* ── Emoji picker popup ── */}
      {showEmoji && (
        <div className="emoji-picker" role="dialog" aria-label="Emoji picker">
          {QUICK_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              className="emoji-item"
              onClick={() => insertEmoji(emoji)}
              title={emoji}
              type="button"
              aria-label={`Insert ${emoji}`}
            >
              {emoji}
            </button>
          ))}
        </div>
      )}

      {/* ── Draft indicator ── */}
      {isDraft && (
        <div className="draft-badge" style={{ marginTop: '8px', display: 'flex', width: 'fit-content' }}>
          <span className="dot" />
          Draft auto-saved
        </div>
      )}
    </div>
  );
}