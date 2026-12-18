import React, { useState, useEffect, useRef } from 'react';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

const GREETINGS = [
  "Season's Greetings!",
  'Warm Winter Wishes!',
  'Happy Holidays!',
];

const BURST_PARTICLES = [
  { top: '24%', left: '52%', bx: '-24px', by: '-30px' },
  { top: '28%', left: '58%', bx: '26px', by: '-34px' },
  { top: '38%', left: '46%', bx: '-32px', by: '-16px' },
  { top: '36%', left: '64%', bx: '34px', by: '-18px' },
  { top: '20%', left: '50%', bx: '4px', by: '-38px' },
  { top: '44%', left: '55%', bx: '22px', by: '-6px' },
];

/**
 * ChristmasSnowman Component
 * Cute, 3D-shaded animated snowman positioned cleanly in the bottom-left corner.
 * Features natural blinking, scarf breeze, occasional head tilt, shoulder-pivoted
 * waving, interactive snow burst + greeting on click/tap, and auto-tuck on mobile input focus.
 */
const ChristmasSnowman = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isExcited, setIsExcited] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [greetingIndex, setGreetingIndex] = useState(0);
  const excitedTimerRef = useRef(null);

  // Automatically tuck slightly when user focuses a form control on smaller screens
  useEffect(() => {
    const handleFocusIn = (e) => {
      if (window.innerWidth >= 992) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        setIsInputFocused(true);
      }
    };

    const handleFocusOut = () => {
      setTimeout(() => {
        const activeTag = document.activeElement?.tagName;
        if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && activeTag !== 'SELECT') {
          setIsInputFocused(false);
        }
      }, 120);
    };

    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    return () => {
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (excitedTimerRef.current) clearTimeout(excitedTimerRef.current);
    };
  }, []);

  const handleSnowmanClick = () => {
    if (prefersReducedMotion) return;
    setGreetingIndex((prev) => (prev + 1) % GREETINGS.length);
    setIsExcited(true);
    if (excitedTimerRef.current) clearTimeout(excitedTimerRef.current);
    excitedTimerRef.current = setTimeout(() => {
      setIsExcited(false);
    }, 2200);
  };

  if (isMinimized) {
    return (
      <div className="cmb-xmas-snowman-dock is-minimized">
        <button
          type="button"
          className="cmb-xmas-snowman-restore-btn"
          onClick={() => setIsMinimized(false)}
          aria-label="Show animated Christmas snowman"
          title="Show Snowman"
        >
          <span aria-hidden="true">☃</span>
          <span className="d-none d-sm-inline">Snowman</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className={`cmb-xmas-snowman-dock ${isInputFocused ? 'is-auto-tucked' : ''}`}
      data-christmas-snowman="true"
    >
      <div className="cmb-xmas-snowman-stage">
        {isExcited && (
          <div className="cmb-xmas-snowman-greeting" role="status" aria-live="polite">
            {GREETINGS[greetingIndex]}
          </div>
        )}

        <button
          type="button"
          className={`cmb-xmas-snowman-btn ${isExcited ? 'is-excited' : ''}`}
          onClick={handleSnowmanClick}
          aria-label="Festive Christmas Snowman — click for a holiday greeting"
          title="Click me!"
        >
          {isExcited && (
            <div className="cmb-xmas-snowman-burst" aria-hidden="true">
              {BURST_PARTICLES.map((pt, idx) => (
                <span
                  key={idx}
                  className="cmb-xmas-burst-dot"
                  style={{
                    top: pt.top,
                    left: pt.left,
                    '--bx': pt.bx,
                    '--by': pt.by,
                  }}
                />
              ))}
            </div>
          )}

          <svg
            viewBox="0 0 130 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="cmb-xmas-snowman-svg"
            style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
          >
            <defs>
              <radialGradient id="cmbSnowBall" cx="38%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="58%" stopColor="#EEF5FC" />
                <stop offset="100%" stopColor="#C4D8EC" />
              </radialGradient>
              <radialGradient id="cmbSnowDrift" cx="50%" cy="40%" r="55%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="70%" stopColor="#DCEBF7" />
                <stop offset="100%" stopColor="#B8CEE3" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="cmbScarfRed" x1="36" y1="68" x2="96" y2="112" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E1384B" />
                <stop offset="55%" stopColor="#B61C2E" />
                <stop offset="100%" stopColor="#7A0F1D" />
              </linearGradient>
              <linearGradient id="cmbHatCharcoal" x1="42" y1="10" x2="88" y2="42" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3B3D42" />
                <stop offset="55%" stopColor="#1E1F23" />
                <stop offset="100%" stopColor="#101114" />
              </linearGradient>
              <linearGradient id="cmbCarrotNose" x1="64" y1="53" x2="89" y2="59" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF9742" />
                <stop offset="100%" stopColor="#D65218" />
              </linearGradient>
              <filter id="cmbSnowmanShadow" x="-15%" y="-10%" width="130%" height="130%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#101824" floodOpacity="0.22" />
              </filter>
            </defs>

            {/* Snowy Base Mound */}
            <ellipse cx="64" cy="147" rx="46" ry="11" fill="url(#cmbSnowDrift)" />
            <ellipse cx="64" cy="144" rx="28" ry="5" fill="#7D98B4" fillOpacity="0.26" />

            <g filter="url(#cmbSnowmanShadow)">
              {/* Left Twig Arm */}
              <g>
                <path
                  d="M 40 88 Q 22 83, 14 73 M 22 81 L 17 70 M 26 83 L 14 82"
                  stroke="#694228"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Right Waving Twig Arm */}
              <g className="cmb-xmas-snowman-wave-arm">
                <path
                  d="M 88 86 Q 105 74, 114 58 M 106 70 L 118 66 M 108 66 L 106 55"
                  stroke="#694228"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Lower Snowball */}
              <circle cx="64" cy="117" r="29" fill="url(#cmbSnowBall)" />
              {/* Chest Shadow from Middle Ball */}
              <ellipse cx="64" cy="95" rx="18" ry="5.5" fill="#9BB6D1" fillOpacity="0.28" />

              {/* Middle Snowball */}
              <circle cx="64" cy="87" r="22" fill="url(#cmbSnowBall)" />

              {/* Coal & Gold Festive Coat Buttons */}
              <circle cx="65" cy="85" r="2.7" fill="#23252A" />
              <circle cx="64.2" cy="84.2" r="0.8" fill="#6F747D" />
              <circle cx="65" cy="96" r="2.7" fill="#D6A146" />
              <circle cx="64.2" cy="95.2" r="0.8" fill="#FFF0C4" />
              <circle cx="65" cy="112" r="2.9" fill="#23252A" />
              <circle cx="64.2" cy="111.2" r="0.8" fill="#6F747D" />
              <circle cx="65" cy="124" r="2.9" fill="#23252A" />
              <circle cx="64.2" cy="123.2" r="0.8" fill="#6F747D" />

              {/* Red Christmas Scarf (Fluttering Tail + Neck Wrap) */}
              <g className="cmb-xmas-snowman-scarf-tail">
                <path
                  d="M 73 72 L 89 98 C 91 101, 86 104, 82 103 L 75 100 L 68 74 Z"
                  fill="url(#cmbScarfRed)"
                />
                <path d="M 78 96 L 86 94" stroke="#FFD579" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M 80 103 L 79 107 M 84 103 L 84 107 M 88 102 L 89 106" stroke="#F8E2BA" strokeWidth="1.4" strokeLinecap="round" />
              </g>
              <path
                d="M 44 69 Q 64 78, 84 69 C 86 74, 84 78, 80 79 Q 64 85, 47 79 C 43 78, 42 74, 44 69 Z"
                fill="url(#cmbScarfRed)"
              />
              <path d="M 49 74 Q 64 80, 79 74" stroke="#FFD579" strokeWidth="1.8" strokeOpacity="0.88" strokeLinecap="round" />

              {/* HEAD GROUP (Gentle Tilt + Blinking + Top Hat) */}
              <g className="cmb-xmas-snowman-head">
                {/* Head Snowball */}
                <circle cx="64" cy="54" r="18" fill="url(#cmbSnowBall)" />

                {/* Rosy Winter Cheeks */}
                <ellipse cx="53" cy="59" rx="3.4" ry="2.2" fill="#F28A8A" fillOpacity="0.58" />
                <ellipse cx="75" cy="59" rx="3.4" ry="2.2" fill="#F28A8A" fillOpacity="0.58" />

                {/* Blinking Glossy Eyes */}
                <g className="cmb-xmas-snowman-eye">
                  <circle cx="57.5" cy="51" r="2.3" fill="#1E2024" />
                  <circle cx="58.2" cy="50.1" r="0.85" fill="#FFFFFF" />
                </g>
                <g className="cmb-xmas-snowman-eye">
                  <circle cx="71" cy="51" r="2.3" fill="#1E2024" />
                  <circle cx="71.7" cy="50.1" r="0.85" fill="#FFFFFF" />
                </g>

                {/* Pebble Smile */}
                <circle cx="57.5" cy="63" r="1.25" fill="#23252A" />
                <circle cx="61" cy="64.5" r="1.35" fill="#23252A" />
                <circle cx="65" cy="64.8" r="1.35" fill="#23252A" />
                <circle cx="69" cy="64.3" r="1.35" fill="#23252A" />
                <circle cx="72.5" cy="62.6" r="1.25" fill="#23252A" />

                {/* 3D Carrot Nose */}
                <path d="M 64 53.5 L 86 57.5 L 64 59.5 Z" fill="url(#cmbCarrotNose)" />
                <ellipse cx="64" cy="56.5" rx="2.4" ry="3" fill="#F27329" />
                <path d="M 70 55.2 L 70.5 57.5 M 76 56 L 76.4 57.8" stroke="#B54012" strokeWidth="0.9" strokeLinecap="round" />

                {/* Classic Charcoal Top Hat + Snow Dusting + Holly */}
                <ellipse cx="64" cy="39" rx="21" ry="4.5" fill="#1B1C20" />
                <path d="M 50 38 L 52 17 C 52 15, 76 15, 76 17 L 78 38 Z" fill="url(#cmbHatCharcoal)" />
                {/* Crimson Hat Band */}
                <path d="M 50.5 34 Q 64 36.5, 77.5 34 L 77.8 38 Q 64 40.5, 50.2 38 Z" fill="#C42235" />
                {/* Snow Resting on Hat Crown & Brim */}
                <path
                  d="M 51 17 C 55 13, 62 14, 67 13.5 C 72 13, 76 14.5, 76.5 17.5 C 72 19, 64 17.5, 57 18.5 C 53 19, 50.5 18.5, 51 17 Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M 44 37.5 Q 48 35.5, 52 38 Q 47 39.8, 44 37.5 Z"
                  fill="#F5FAFF"
                />
                {/* Tiny Holly Garnish */}
                <ellipse cx="74" cy="34.5" rx="4" ry="2" transform="rotate(-24 74 34.5)" fill="#1E5A3B" />
                <ellipse cx="78" cy="36.5" rx="3.8" ry="1.9" transform="rotate(18 78 36.5)" fill="#29754D" />
                <circle cx="75.5" cy="36" r="1.8" fill="#DF384A" />
                <circle cx="77.8" cy="34.5" r="1.5" fill="#FF5A6B" />
              </g>
            </g>
          </svg>
        </button>

        {/* Discreet Tuck Button */}
        <button
          type="button"
          className="cmb-xmas-snowman-tuck-btn"
          onClick={() => setIsMinimized(true)}
          aria-label="Hide snowman"
          title="Tuck snowman aside"
        >
          <i className="bi bi-x" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default ChristmasSnowman;
