/**
 * components/LoadingSpinner.jsx
 * Reusable animated spinner component.
 *
 * Props:
 *   size   {string}  – 'sm' | 'md' | 'lg'
 *   color  {string}  – CSS color (default: currentColor)
 *   label  {string}  – aria-label
 *
 * Experiment 1.1.2 – Draft Management System
 */
import React from 'react';

const SIZE_MAP = { sm: 16, md: 22, lg: 36 };

const LoadingSpinner = React.memo(function LoadingSpinner({
  size = 'md',
  color = 'currentColor',
  label = 'Loading…',
}) {
  const px = SIZE_MAP[size] ?? SIZE_MAP.md;

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      aria-label={label}
      role="status"
      style={{
        animation: 'spin 0.75s linear infinite',
        display: 'inline-block',
        verticalAlign: 'middle',
        flexShrink: 0,
      }}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke={color}
        strokeWidth="2.5"
        strokeOpacity="0.25"
      />
      <path
        d="M12 2a10 10 0 0 1 10 10"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Inline keyframes via style tag trick — or rely on global CSS */}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </svg>
  );
});

export default LoadingSpinner;
