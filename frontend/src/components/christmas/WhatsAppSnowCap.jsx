import React, { useId } from 'react';

/**
 * WhatsAppSnowCap Component
 * Renders realistic snow that gradually accumulates along the upper circular rim
 * of the floating WhatsApp button and occasionally sheds tiny falling flakes,
 * without ever obstructing the WhatsApp icon or click interaction.
 */
const WhatsAppSnowCap = () => {
  const uid = useId().replace(/:/g, '');
  const gradId = `waSnowGrad-${uid}`;
  const shadowId = `waSnowShadow-${uid}`;

  return (
    <span className="cmb-xmas-wa-snow-wrap" aria-hidden="true">
      <svg
        viewBox="0 0 64 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="cmb-xmas-wa-snow-cap"
      >
        <defs>
          <linearGradient id={gradId} x1="32" y1="1" x2="32" y2="21" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="68%" stopColor="#F2F8FE" />
            <stop offset="100%" stopColor="#CFE3F5" />
          </linearGradient>
          <linearGradient id={shadowId} x1="32" y1="8" x2="32" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0E5A2C" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0A3D1D" stopOpacity="0.34" />
          </linearGradient>
        </defs>

        {/* Soft contact shadow resting on top curve of WhatsApp button */}
        <path
          d="M 5 20.5 C 7 12.5, 18.5 7, 32 7 C 45.5 7, 57 12.5, 59 20.5 C 55.5 17.8, 49.5 15.6, 44.5 14.5 C 39.5 13.4, 24.5 13.4, 19.5 14.5 C 14.5 15.6, 8.5 17.8, 5 20.5 Z"
          fill={`url(#${shadowId})`}
        />

        {/* Pillowy Sculpted Snow Accumulation Cap Hugging the Upper Rim */}
        <path
          d="M 4.2 19.2 C 3.4 16.4, 6.2 13.5, 9.5 11.4 C 12.8 7.5, 17.4 5.2, 22.8 5.2 C 25.4 2.5, 30.8 1.5, 35.6 3.0 C 39.8 2.2, 44.8 4.4, 47.8 7.4 C 52.8 7.8, 57.6 11.8, 59.8 16.2 C 60.8 18.2, 59.2 21.0, 56.8 20.2 C 54.6 19.4, 53.5 16.8, 51.0 15.2 C 47.6 13.0, 44.2 13.8, 41.2 12.6 C 37.2 11.0, 27.6 11.0, 23.0 12.6 C 19.4 13.9, 16.2 12.8, 12.8 15.0 C 10.2 16.6, 9.2 19.4, 6.8 20.0 C 5.4 20.4, 4.5 19.9, 4.2 19.2 Z"
          fill={`url(#${gradId})`}
        />

        {/* Crisp Specular Frost Highlights */}
        <path
          d="M 16 8.2 C 20 5.8, 25.5 5.4, 29 5.5 M 34 4.4 C 38.5 4.2, 43 5.8, 46 8.2"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.92"
        />
        <circle cx="21" cy="7.2" r="1.1" fill="#FFFFFF" />
        <circle cx="43.5" cy="6.8" r="1" fill="#FFFFFF" />
      </svg>

      {/* Subtle Occasional Shedding Snow Flakes */}
      <span className="cmb-xmas-wa-shed-flake flake-1" />
      <span className="cmb-xmas-wa-shed-flake flake-2" />
      <span className="cmb-xmas-wa-shed-flake flake-3" />
      <span className="cmb-xmas-wa-shed-flake flake-4" />
    </span>
  );
};

export default WhatsAppSnowCap;
