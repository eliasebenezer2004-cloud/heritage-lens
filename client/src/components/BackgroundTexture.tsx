import React from 'react';

/**
 * BackgroundTexture - Adds subtle noise and texture overlays
 * Inspired by Cult UI and Aceternity UI texture patterns
 * Creates visual depth with grain effects and gradients
 */
export const BackgroundTexture: React.FC<{
  variant?: 'noise' | 'grain' | 'gradient' | 'mesh';
  opacity?: number;
}> = ({ variant = 'noise', opacity = 0.03 }) => {
  const svgNoise = `
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" result="noise" />
          <feColorMatrix in="noise" type="saturate" values="0" />
        </filter>
      </defs>
      <rect width="100%" height="100%" fill="currentColor" filter="url(#noise)" opacity="${opacity}" />
    </svg>
  `;

  const svgGrain = `
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="6" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1" />
        </filter>
      </defs>
      <rect width="100%" height="100%" fill="currentColor" filter="url(#grain)" opacity="${opacity * 1.5}" />
    </svg>
  `;

  const svgMesh = `
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#c9a961;stop-opacity:${opacity}" />
          <stop offset="100%" style="stop-color:#6b1f3a;stop-opacity:${opacity}" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad1)" />
    </svg>
  `;

  const getSvgData = () => {
    switch (variant) {
      case 'grain':
        return svgGrain;
      case 'mesh':
        return svgMesh;
      case 'noise':
      default:
        return svgNoise;
    }
  };

  const svgData = getSvgData();
  const encodedSvg = encodeURIComponent(svgData);
  const backgroundImage = `url("data:image/svg+xml,${encodedSvg}")`;

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage,
        backgroundSize: '100% 100%',
        backgroundRepeat: 'repeat',
      }}
    />
  );
};

/**
 * GradientOverlay - Animated gradient overlay with sharp boxy design
 */
export const GradientOverlay: React.FC<{
  colors?: [string, string];
  direction?: 'to-r' | 'to-b' | 'to-br';
  opacity?: number;
}> = ({ colors = ['#c9a961', '#6b1f3a'], direction = 'to-br', opacity = 0.1 }) => {
  const directionMap = {
    'to-r': 'to right',
    'to-b': 'to bottom',
    'to-br': 'to bottom right',
  };

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: `linear-gradient(${directionMap[direction]}, ${colors[0]}, ${colors[1]})`,
        opacity,
      }}
    />
  );
};
