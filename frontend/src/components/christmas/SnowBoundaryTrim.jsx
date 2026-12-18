import React, { useId } from 'react';

/**
 * SnowBoundaryTrim Component
 * Adds delicate architectural holiday section trims:
 * - "snow-ledge": soft sculpted snow drift resting along the upper border of dark masonry sections.
 * - "frost-filigree": refined evergreen & gold winter divider for light editorial sections.
 */
const SnowBoundaryTrim = ({ variant = 'snow-ledge', className = '' }) => {
  const uid = useId().replace(/:/g, '');

  if (variant === 'frost-filigree') {
    return (
      <div className={`cmb-xmas-frost-divider ${className}`.trim()} aria-hidden="true">
        <span className="cmb-xmas-frost-line" />
        <span className="cmb-xmas-frost-emblem">
          <i className="bi bi-snow2" style={{ color: 'var(--cmb-xmas-gold)' }} />
          <i className="bi bi-stars" style={{ color: 'var(--cmb-xmas-pine)', fontSize: '0.75rem' }} />
          <i className="bi bi-snow2" style={{ color: 'var(--cmb-xmas-gold)' }} />
        </span>
        <span className="cmb-xmas-frost-line is-right" />
      </div>
    );
  }

  return (
    <div className={`cmb-xmas-snow-ledge ${className}`.trim()} aria-hidden="true">
      <svg
        viewBox="0 0 1200 22"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`snowLedge-${uid}`} x1="600" y1="0" x2="600" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#F2F7FC" />
            <stop offset="100%" stopColor="#C8DDF2" />
          </linearGradient>
        </defs>

        {/* Subtle underside frost shadow over dark section */}
        <path
          d="M 0 0 L 1200 0 L 1200 9 C 1110 15, 1020 7, 920 14 C 810 21, 700 8, 590 15 C 480 21, 360 9, 250 14 C 145 19, 65 8, 0 12 Z"
          fill="#0F1722"
          fillOpacity="0.22"
        />

        {/* Soft Snow Drift Contour */}
        <path
          d="M 0 0 L 1200 0 L 1200 6.5 C 1110 12.5, 1020 4.5, 920 11.5 C 810 18.5, 700 5.5, 590 12.5 C 480 18.5, 360 6.5, 250 11.5 C 145 16.5, 65 5.5, 0 9.5 Z"
          fill={`url(#snowLedge-${uid})`}
          stroke="#D3E4F4"
          strokeWidth="0.9"
        />
      </svg>
    </div>
  );
};

export default SnowBoundaryTrim;
