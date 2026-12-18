import React from 'react';

const STARS = [
  { top: '14%', left: '16%', dur: '4.2s', delay: '0s', size: '2.5px' },
  { top: '22%', left: '34%', dur: '5.1s', delay: '0.8s', size: '3px' },
  { top: '12%', left: '54%', dur: '3.9s', delay: '1.6s', size: '2px' },
  { top: '19%', left: '72%', dur: '4.8s', delay: '0.4s', size: '3px' },
  { top: '28%', left: '88%', dur: '4.4s', delay: '2.1s', size: '2.5px' },
  { top: '42%', left: '8%', dur: '5.5s', delay: '1.2s', size: '2px' },
  { top: '38%', left: '92%', dur: '4.1s', delay: '1.9s', size: '2.5px' },
  { top: '66%', left: '84%', dur: '5.0s', delay: '0.5s', size: '2px' },
];

/**
 * FestiveStarfield Component
 * Subtle warm twinkling winter star points for dark architectural heroes and sections.
 */
const FestiveStarfield = ({ className = '' }) => {
  return (
    <div className={`cmb-xmas-starfield ${className}`.trim()} aria-hidden="true">
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="cmb-xmas-star"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            '--star-dur': star.dur,
            '--star-delay': star.delay,
          }}
        />
      ))}
    </div>
  );
};

export default FestiveStarfield;
