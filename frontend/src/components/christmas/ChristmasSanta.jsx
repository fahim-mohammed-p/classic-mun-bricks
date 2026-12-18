import React, { useEffect, useState } from 'react';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

const INITIAL_DELAY_MS = 3200;
const FLIGHT_DURATION_MS = 13200;
const FLIGHT_COOLDOWN_MS = 42000;

const STARDUST_SPARKS = [
  { top: '18%', left: '78%', size: '5px', dur: '1.15s', delay: '0s' },
  { top: '34%', left: '66%', size: '4px', dur: '1.35s', delay: '0.18s' },
  { top: '52%', left: '74%', size: '6px', dur: '1.2s', delay: '0.35s' },
  { top: '26%', left: '52%', size: '3.5px', dur: '1.45s', delay: '0.52s' },
  { top: '64%', left: '58%', size: '4.5px', dur: '1.25s', delay: '0.7s' },
  { top: '42%', left: '40%', size: '4px', dur: '1.5s', delay: '0.25s' },
  { top: '70%', left: '44%', size: '3px', dur: '1.4s', delay: '0.88s' },
  { top: '22%', left: '28%', size: '4px', dur: '1.55s', delay: '0.62s' },
  { top: '56%', left: '22%', size: '3px', dur: '1.3s', delay: '0.42s' },
  { top: '44%', left: '12%', size: '3.5px', dur: '1.6s', delay: '0.95s' },
];

/**
 * ChristmasSanta Component
 * 3D-shaded Santa Claus in an ornate crimson & gold sleigh pulled by reindeer,
 * gliding occasionally across the upper sky corridor below the navigation bar.
 */
const ChristmasSanta = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [flightState, setFlightState] = useState({ isFlying: false, key: 0 });

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    let launchTimer = null;
    let endTimer = null;
    let disposed = false;

    const triggerFlight = () => {
      if (disposed || document.hidden) {
        launchTimer = setTimeout(triggerFlight, 8000);
        return;
      }
      setFlightState((prev) => ({ isFlying: true, key: prev.key + 1 }));

      endTimer = setTimeout(() => {
        if (disposed) return;
        setFlightState((prev) => ({ ...prev, isFlying: false }));
        launchTimer = setTimeout(triggerFlight, FLIGHT_COOLDOWN_MS);
      }, FLIGHT_DURATION_MS);
    };

    launchTimer = setTimeout(triggerFlight, INITIAL_DELAY_MS);

    return () => {
      disposed = true;
      if (launchTimer) clearTimeout(launchTimer);
      if (endTimer) clearTimeout(endTimer);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || !flightState.isFlying) {
    return null;
  }

  return (
    <div className="cmb-xmas-santa-layer" aria-hidden="true">
      <div
        key={flightState.key}
        className="cmb-xmas-santa-rig is-flying"
      >
        {/* Festive Golden Stardust Trail */}
        <div className="cmb-xmas-stardust-trail">
          {STARDUST_SPARKS.map((spark, idx) => (
            <span
              key={idx}
              className="cmb-xmas-trail-spark"
              style={{
                top: spark.top,
                left: spark.left,
                width: spark.size,
                height: spark.size,
                '--sp-dur': spark.dur,
                '--sp-delay': spark.delay,
              }}
            />
          ))}
        </div>

        {/* 3D-Styled Illustrated Santa, Sleigh & Reindeer SVG */}
        <svg
          viewBox="0 0 460 155"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="cmbSleighBody" x1="20" y1="60" x2="170" y2="128" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E13A4D" />
              <stop offset="52%" stopColor="#A91B2D" />
              <stop offset="100%" stopColor="#650B16" />
            </linearGradient>
            <linearGradient id="cmbSleighGold" x1="15" y1="110" x2="195" y2="145" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF0B8" />
              <stop offset="45%" stopColor="#E1AB4A" />
              <stop offset="100%" stopColor="#9B6718" />
            </linearGradient>
            <linearGradient id="cmbSantaCoat" x1="75" y1="45" x2="135" y2="105" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EE3E52" />
              <stop offset="60%" stopColor="#B81D30" />
              <stop offset="100%" stopColor="#7C101E" />
            </linearGradient>
            <linearGradient id="cmbGiftSack" x1="28" y1="42" x2="82" y2="95" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B9804D" />
              <stop offset="100%" stopColor="#6B4221" />
            </linearGradient>
            <linearGradient id="cmbDeerFront" x1="340" y1="48" x2="430" y2="125" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B97B4B" />
              <stop offset="65%" stopColor="#8B542C" />
              <stop offset="100%" stopColor="#5D3418" />
            </linearGradient>
            <linearGradient id="cmbDeerBack" x1="230" y1="54" x2="315" y2="125" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#996138" />
              <stop offset="100%" stopColor="#5C3419" />
            </linearGradient>
            <radialGradient id="cmbRudolphGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF5252" stopOpacity="1" />
              <stop offset="45%" stopColor="#FF2A2A" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FF2A2A" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="cmbLanternGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF7CC" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#FFCB57" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#FFCB57" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Golden Reins connecting sleigh to reindeer */}
          <path
            d="M 134 78 Q 202 88, 268 74 Q 325 65, 385 68"
            stroke="#F4C96B"
            strokeWidth="1.6"
            strokeOpacity="0.85"
            fill="none"
          />
          <path
            d="M 134 81 Q 195 94, 255 83 Q 305 74, 345 77"
            stroke="#D69C3A"
            strokeWidth="1.2"
            strokeOpacity="0.7"
            fill="none"
          />

          {/* REAR REINDEER */}
          <g className="cmb-xmas-reindeer-team">
            {/* Legs */}
            <path d="M 244 96 L 222 117 L 216 115" stroke="#5C3419" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 254 98 L 245 123 L 239 124" stroke="#6E4020" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 288 94 L 304 114 L 312 112" stroke="#5C3419" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 294 92 L 318 102 L 325 99" stroke="#784623" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Body & Neck */}
            <ellipse cx="270" cy="88" rx="28" ry="13" transform="rotate(-8 270 88)" fill="url(#cmbDeerBack)" />
            <path d="M 287 82 Q 297 65, 305 58 L 314 64 Q 306 78, 296 90 Z" fill="url(#cmbDeerBack)" />
            {/* Tail */}
            <ellipse cx="242" cy="83" rx="5" ry="3.5" transform="rotate(-25 242 83)" fill="#E9D8C4" />
            {/* Head */}
            <ellipse cx="313" cy="58" rx="11" ry="6.5" transform="rotate(14 313 58)" fill="#8B542C" />
            {/* Antlers */}
            <path d="M 307 52 C 304 42, 298 37, 294 34 M 303 44 L 308 37 M 310 52 C 313 41, 319 37, 323 33 M 315 42 L 319 39" stroke="#E5C89F" strokeWidth="2.1" strokeLinecap="round" />
            {/* Festive Collar */}
            <path d="M 290 74 Q 298 78, 302 82" stroke="#C82333" strokeWidth="4" strokeLinecap="round" />
            <circle cx="299" cy="81" r="2.5" fill="#FFD166" />
          </g>

          {/* MID REINDEER */}
          <g className="cmb-xmas-reindeer-team" style={{ animationDelay: '-0.3s' }}>
            <path d="M 302 91 L 281 114 L 274 112" stroke="#6E4020" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 312 93 L 304 120 L 297 121" stroke="#7E4B26" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 347 89 L 364 111 L 372 109" stroke="#6E4020" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 353 86 L 378 97 L 386 94" stroke="#8C552D" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="328" cy="83" rx="29" ry="13.5" transform="rotate(-7 328 83)" fill="url(#cmbDeerFront)" />
            <path d="M 345 77 Q 356 60, 365 52 L 374 59 Q 366 74, 354 85 Z" fill="url(#cmbDeerFront)" />
            <ellipse cx="299" cy="78" rx="5.5" ry="3.8" transform="rotate(-24 299 78)" fill="#F3E5D5" />
            <ellipse cx="372" cy="52" rx="11.5" ry="6.8" transform="rotate(14 372 52)" fill="#9E6338" />
            <path d="M 366 46 C 362 35, 356 30, 351 27 M 362 37 L 367 30 M 369 46 C 373 34, 379 29, 384 26 M 375 35 L 380 32" stroke="#ECD3AE" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 349 69 Q 357 73, 361 77" stroke="#1E4D38" strokeWidth="4.2" strokeLinecap="round" />
            <circle cx="358" cy="76" r="2.7" fill="#FFD166" />
          </g>

          {/* LEAD REINDEER (RUDOLPH) */}
          <g className="cmb-xmas-reindeer-lead">
            <path d="M 358 84 L 336 108 L 328 106" stroke="#6E4020" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 370 86 L 360 115 L 352 117" stroke="#854E27" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 405 82 L 424 104 L 433 101" stroke="#6E4020" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 411 79 L 438 90 L 446 86" stroke="#9A5D31" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="386" cy="76" rx="31" ry="14" transform="rotate(-8 386 76)" fill="url(#cmbDeerFront)" />
            {/* Creamy chest highlight */}
            <ellipse cx="403" cy="74" rx="11" ry="8" fill="#DFC3A6" fillOpacity="0.45" />
            <path d="M 404 70 Q 416 51, 425 43 L 434 50 Q 425 66, 413 78 Z" fill="url(#cmbDeerFront)" />
            <ellipse cx="355" cy="71" rx="6" ry="4" transform="rotate(-24 355 71)" fill="#FFF5E8" />
            {/* Head */}
            <ellipse cx="433" cy="44" rx="12.5" ry="7.2" transform="rotate(14 433 44)" fill="#A96B3D" />
            <circle cx="431" cy="41.5" r="1.7" fill="#1A1512" />
            {/* Ear */}
            <ellipse cx="422" cy="39" rx="4.5" ry="2.2" transform="rotate(-35 422 39)" fill="#8B542C" />
            {/* Majestic Antlers */}
            <path d="M 426 37 C 422 25, 416 20, 410 16 M 422 28 L 427 20 M 430 37 C 434 24, 440 19, 446 15 M 436 26 L 442 23" stroke="#F4DEB9" strokeWidth="2.4" strokeLinecap="round" />
            {/* Festive Red Collar + Gold Bell */}
            <path d="M 408 61 Q 416 65, 421 70" stroke="#D12236" strokeWidth="4.6" strokeLinecap="round" />
            <circle cx="417" cy="69" r="3" fill="#FFD166" />
            {/* Glowing Rudolph Nose */}
            <circle cx="445" cy="47" r="11" fill="url(#cmbRudolphGlow)" className="cmb-xmas-rudolph-nose" />
            <circle cx="445" cy="47" r="3.6" fill="#FF3B47" />
            <circle cx="444" cy="46" r="1.2" fill="#FFD6D9" />
          </g>

          {/* ORNATE SLEIGH + SANTA + GIFTS */}
          <g>
            {/* Overflowing Gift Sack & Wrapped Presents */}
            <path d="M 38 78 C 30 58, 42 40, 62 42 C 78 44, 88 58, 84 82 Z" fill="url(#cmbGiftSack)" />
            <rect x="44" y="42" width="17" height="17" rx="2.5" transform="rotate(-14 44 42)" fill="#1E6B47" />
            <path d="M 52 40 L 56 57 M 45 50 L 61 46" stroke="#FFD166" strokeWidth="2.2" />
            <rect x="61" y="38" width="16" height="15" rx="2.5" transform="rotate(11 61 38)" fill="#D6A146" />
            <path d="M 69 38 L 66 53 M 60 45 L 76 48" stroke="#B82334" strokeWidth="2.2" />

            {/* SANTA CLAUS */}
            {/* Waving Back Arm */}
            <g className="cmb-xmas-santa-arm">
              <path d="M 96 63 Q 82 47, 78 38" stroke="#D12236" strokeWidth="9.5" strokeLinecap="round" />
              <circle cx="77" cy="36" r="4.8" fill="#1E4D38" />
              <circle cx="81" cy="42" r="4.5" fill="#FFFDF8" />
            </g>
            {/* Torso / Coat */}
            <path d="M 84 58 C 80 76, 82 94, 96 98 L 122 98 C 128 84, 126 66, 114 56 Z" fill="url(#cmbSantaCoat)" />
            {/* Black Belt & Gold Buckle */}
            <path d="M 84 82 Q 104 86, 123 81" stroke="#181818" strokeWidth="5.5" strokeLinecap="round" />
            <rect x="103" y="78" width="9" height="8" rx="1.5" fill="none" stroke="#FFD166" strokeWidth="2.2" />
            {/* Front Arm holding Reins */}
            <path d="M 112 64 Q 126 72, 134 78" stroke="#D12236" strokeWidth="9" strokeLinecap="round" />
            <circle cx="135" cy="78" r="4.6" fill="#1E4D38" />
            {/* Santa Head */}
            <circle cx="104" cy="46" r="11" fill="#FCD6BA" />
            {/* Rosy Cheek & Eye */}
            <circle cx="109" cy="48" r="2.2" fill="#F2938B" fillOpacity="0.65" />
            <circle cx="109" cy="44" r="1.3" fill="#1D1A18" />
            {/* Fluffy Beard */}
            <path d="M 94 48 C 93 62, 102 68, 112 65 C 119 62, 119 52, 113 48 C 109 50, 100 51, 94 48 Z" fill="#FFFFFF" />
            {/* Mustache */}
            <path d="M 103 49 Q 110 47, 115 51 Q 108 53, 103 49 Z" fill="#F6F7F9" />
            {/* Santa Hat + Fur Trim + Pom-Pom */}
            <path d="M 92 40 C 94 25, 106 21, 115 27 C 108 29, 100 30, 90 36 Z" fill="#CC1F33" />
            <path d="M 91 40 Q 103 36, 114 40" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="88" cy="36" r="4" fill="#FFFFFF" />

            {/* Sleigh Body Shell */}
            <path
              d="M 22 68 C 20 96, 36 116, 74 118 L 146 118 C 166 118, 178 103, 180 86 C 170 90, 152 93, 138 80 C 131 73, 121 76, 112 86 C 95 97, 68 97, 50 78 C 40 68, 30 62, 22 68 Z"
              fill="url(#cmbSleighBody)"
            />
            {/* Sleigh Gold Rim Trim */}
            <path
              d="M 22 68 C 30 62, 40 68, 50 78 C 68 97, 95 97, 112 86 C 121 76, 131 73, 138 80 C 152 93, 170 90, 180 86"
              stroke="url(#cmbSleighGold)"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            {/* Decorative Gold Swirl on Sleigh Side */}
            <path
              d="M 52 103 Q 85 110, 124 103 Q 146 98, 160 105"
              stroke="#FFD579"
              strokeWidth="2.2"
              strokeOpacity="0.82"
              strokeLinecap="round"
              fill="none"
            />
            {/* Glowing Sleigh Bow Lantern */}
            <circle cx="179" cy="83" r="14" fill="url(#cmbLanternGlow)" />
            <rect x="175" y="79" width="7" height="9" rx="2" fill="#FFE699" stroke="#9B6718" strokeWidth="1.2" />

            {/* Curved Gold Sleigh Runners */}
            <path
              d="M 16 126 Q 38 134, 65 132 L 160 132 C 180 132, 192 122, 190 108 C 188 101, 180 102, 180 108"
              stroke="url(#cmbSleighGold)"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Runner Struts */}
            <path d="M 56 116 L 54 132 M 102 118 L 102 132 M 148 117 L 150 132" stroke="url(#cmbSleighGold)" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
};

export default ChristmasSanta;
