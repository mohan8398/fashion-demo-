import React from 'react';

// Double-arched Jharokha motif frame
export const JharokhaFrame = ({ className, children, width = '100%', height = '100%' }) => (
  <svg
    viewBox="0 0 400 560"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
    style={{ width, height, position: 'absolute', inset: 0, pointerEvents: 'none' }}
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="goldGradientArch" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8F6B2C" />
        <stop offset="35%" stopColor="#EBCF8F" />
        <stop offset="65%" stopColor="#B28A3F" />
        <stop offset="100%" stopColor="#F3DDA6" />
      </linearGradient>
    </defs>
    {/* Outer Arch */}
    <path
      d="M 12 548 L 12 180 C 12 80 100 12 200 12 C 300 12 388 80 388 180 L 388 548 Z"
      stroke="url(#goldGradientArch)"
      strokeWidth="1.2"
    />
    {/* Inner Arch */}
    <path
      d="M 22 538 L 22 185 C 22 92 105 24 200 24 C 295 24 378 92 378 185 L 378 538 Z"
      stroke="url(#goldGradientArch)"
      strokeWidth="0.8"
      strokeDasharray="4 2"
    />
    {/* Crown Crest finial */}
    <path
      d="M 200 4 L 204 12 L 200 16 L 196 12 Z"
      fill="url(#goldGradientArch)"
    />
  </svg>
);

// Temple border triangle chevron band
export const TempleBorderBand = ({ height = 18, color = '#C9A24D', opacity = 0.55 }) => (
  <div
    style={{
      width: '100%',
      height: `${height}px`,
      overflow: 'hidden',
      position: 'relative',
      opacity,
    }}
    aria-hidden="true"
  >
    <svg
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      viewBox="0 0 1200 18"
    >
      <pattern id="templeTriangle" width="24" height="18" patternUnits="userSpaceOnUse">
        <path d="M 0 18 L 12 0 L 24 18 Z" fill="none" stroke={color} strokeWidth="1" />
        <path d="M 6 18 L 12 9 L 18 18 Z" fill={color} opacity="0.3" />
      </pattern>
      <rect width="100%" height="100%" fill="url(#templeTriangle)" />
    </svg>
  </div>
);

// Jaal Lattice Pattern Overlay
export const JaalPattern = ({ opacity = 0.12, color = '#EBCF8F' }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      opacity,
      pointerEvents: 'none',
      mixBlendMode: 'overlay',
    }}
    aria-hidden="true"
  >
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <pattern id="jaalGrid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 40 20 L 20 40 L 0 20 Z" fill="none" stroke={color} strokeWidth="0.8" />
        <circle cx="20" cy="20" r="1.5" fill={color} />
      </pattern>
      <rect width="100%" height="100%" fill="url(#jaalGrid)" />
    </svg>
  </div>
);

// Buti (Diamond Floret) Motif Pattern
export const ButiPattern = ({ opacity = 0.15, color = '#EBCF8F' }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      opacity,
      pointerEvents: 'none',
    }}
    aria-hidden="true"
  >
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <pattern id="butiGrid" width="48" height="48" patternUnits="userSpaceOnUse">
        <path d="M 24 14 L 29 24 L 24 34 L 19 24 Z" fill="none" stroke={color} strokeWidth="1" />
        <circle cx="24" cy="24" r="1.5" fill={color} />
        <circle cx="24" cy="18" r="0.8" fill={color} />
        <circle cx="24" cy="30" r="0.8" fill={color} />
      </pattern>
      <rect width="100%" height="100%" fill="url(#butiGrid)" />
    </svg>
  </div>
);

// Warp / Weft Loom Lines Motif
export const WarpThreadsPattern = ({ opacity = 0.18 }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      opacity,
      pointerEvents: 'none',
    }}
    aria-hidden="true"
  >
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <pattern id="warpLines" width="6" height="60" patternUnits="userSpaceOnUse">
        <line x1="1" y1="0" x2="1" y2="60" stroke="#EBCF8F" strokeWidth="0.5" strokeOpacity="0.4" />
        <line x1="4" y1="0" x2="4" y2="60" stroke="#EBCF8F" strokeWidth="0.5" strokeOpacity="0.8" />
      </pattern>
      <rect width="100%" height="100%" fill="url(#warpLines)" />
    </svg>
  </div>
);

