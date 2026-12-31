import React from "react";

/**
 * Renders the angled sunlit window patch + swaying botanical leaf shadows
 * projected onto the sage ivory wall. Controlled by hour (0-24), mask preset
 * ('window' | 'blinds' | 'arch'), and subtle cursor parallax offset.
 */
export default function SunlitWall({ hour, preset, pointer }) {
  // Normalized sun position across the day (0 = midnight, 0.5 = noon, 1 = midnight)
  const dayT = Math.max(0, Math.min(1, (hour - 5) / 15));
  // Skew & horizontal sweep imitate sun traveling across a room
  const shiftX = (dayT - 0.5) * 28 + (pointer?.x || 0) * -14;
  const shiftY = Math.sin(dayT * Math.PI) * -14 + (pointer?.y || 0) * -10;
  const skewX = -16 + dayT * 26;
  const rotateDeg = -4 + dayT * 10;

  // Light intensity peaks midday, softens at dawn/dusk/night
  const isNight = hour < 5.5 || hour > 19.5;
  const brightness = isNight
    ? 0.28
    : 0.52 + Math.sin(Math.max(0, Math.min(1, (hour - 5.5) / 14)) * Math.PI) * 0.48;

  const maskId = `sun-mask-${preset}`;
  const leafShiftX = (pointer?.x || 0) * 18;
  const leafShiftY = (pointer?.y || 0) * 12;

  return (
    <div className="sunlit-wall" aria-hidden="true">
      <svg
        className="sunlit-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Soft wall shadow blur */}
          <filter id="window-soft-blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id="leaf-soft-blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="7.5" />
          </filter>
          <filter id="leaf-crisp-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
          <filter id="wall-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.045" />
            </feComponentTransfer>
          </filter>

          {/* Diagonal ambient sunlight wash */}
          <linearGradient id="sun-beam-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F7E6" stopOpacity={brightness} />
            <stop offset="55%" stopColor="#E6E9CF" stopOpacity={brightness * 0.85} />
            <stop offset="100%" stopColor="#D2D7B4" stopOpacity={brightness * 0.55} />
          </linearGradient>

          {/* Window shape presets */}
          <clipPath id="sun-mask-window">
            <polygon points="340,120 790,195 890,820 390,820" />
          </clipPath>

          <clipPath id="sun-mask-blinds">
            <rect x="330" y="100" width="530" height="720" rx="8" />
          </clipPath>

          <clipPath id="sun-mask-arch">
            <path d="M 380 820 L 380 340 A 210 210 0 0 1 800 340 L 800 820 Z" />
          </clipPath>
        </defs>

        {/* Base shaded sage wall */}
        <rect x="0" y="0" width="1440" height="900" fill="#354B34" opacity="0.22" />

        {/* Subtle wall vignette (stronger at edges for natural depth) */}
        <radialGradient id="wall-vignette" cx="46%" cy="44%" r="70%">
          <stop offset="0%" stopColor="#D2D7B4" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#354B34" stopOpacity="0.45" />
        </radialGradient>
        <rect x="0" y="0" width="1440" height="900" fill="url(#wall-vignette)" />

        {/* Moving sunlit window projection */}
        <g
          style={{
            transform: `translate(${shiftX + 90}px, ${shiftY - 30}px) skewX(${skewX}deg) rotate(${rotateDeg}deg)`,
            transformOrigin: "600px 450px",
            transition: "transform 0.35s ease-out",
          }}
        >
          {/* Glowing window light patch */}
          <g filter="url(#window-soft-blur)">
            <g clipPath={`url(#${maskId})`}>
              <rect x="200" y="0" width="900" height="920" fill="url(#sun-beam-grad)" />

              {/* Window mullions (classic 4-pane grid) */}
              {preset === "window" && (
                <g fill="#354B34" opacity="0.32">
                  <rect x="572" y="0" width="18" height="920" />
                  <rect x="240" y="458" width="760" height="18" />
                </g>
              )}

              {/* Venetian blinds slats */}
              {preset === "blinds" && (
                <g fill="#354B34" opacity="0.36">
                  {Array.from({ length: 24 }, (_, i) => (
                    <rect key={i} x="250" y={108 + i * 28} width="720" height="10" />
                  ))}
                </g>
              )}

              {/* Arch frame divider */}
              {preset === "arch" && (
                <g fill="#354B34" opacity="0.3">
                  <rect x="580" y="100" width="18" height="760" />
                  <rect x="330" y="445" width="520" height="16" />
                </g>
              )}
            </g>
          </g>

          {/* Botanical leaf shadows swaying gently inside the sunlight */}
          <g
            className="botanical-sway-primary"
            style={{
              transform: `translate(${leafShiftX}px, ${leafShiftY}px)`,
              transition: "transform 0.45s ease-out",
            }}
          >
            {/* Large soft Monstera leaf silhouette */}
            <g transform="translate(560, 290) rotate(-18) scale(1.15)" filter="url(#leaf-soft-blur)" fill="#354B34" opacity="0.46">
              <path d="M 0 210 C -12 140, -18 90, -10 10 C -3 40, 6 95, 10 210 Z" />
              <path d="M -5 10 C -55 -25, -130 -18, -148 30 C -115 38, -85 40, -68 55 C -96 58, -132 76, -136 112 C -104 108, -74 104, -56 118 C -82 128, -108 152, -102 182 C -70 168, -42 152, -20 132 C -32 162, -30 185, -10 202 Z" />
              <path d="M 4 8 C 52 -28, 128 -22, 146 28 C 112 36, 84 40, 68 56 C 98 58, 134 78, 138 114 C 106 110, 74 106, 56 120 C 84 130, 110 156, 100 186 C 68 170, 42 152, 20 134 C 30 162, 28 186, 8 202 Z" />
            </g>

            {/* Secondary crisp botanical branch entering from top-right */}
            <g transform="translate(760, 110) rotate(24) scale(0.88)" filter="url(#leaf-crisp-blur)" fill="#354B34" opacity="0.34">
              <path d="M 0 0 C -18 70, -40 150, -90 250 C -84 252, -78 250, -72 246 C -26 150, -4 72, 10 2 Z" />
              <ellipse cx="-24" cy="48" rx="46" ry="18" transform="rotate(-38 -24 48)" />
              <ellipse cx="-66" cy="94" rx="52" ry="19" transform="rotate(-14 -66 94)" />
              <ellipse cx="-18" cy="118" rx="48" ry="18" transform="rotate(32 -18 118)" />
              <ellipse cx="-92" cy="156" rx="54" ry="20" transform="rotate(-24 -92 156)" />
              <ellipse cx="-44" cy="186" rx="46" ry="17" transform="rotate(28 -44 186)" />
              <ellipse cx="-112" cy="218" rx="42" ry="15" transform="rotate(-10 -112 218)" />
            </g>
          </g>
        </g>

        {/* Independent foreground foliage shadow sweeping gently across bottom-right */}
        <g
          className="botanical-sway-secondary"
          transform="translate(1060, 520) rotate(-32) scale(1.35)"
          filter="url(#leaf-soft-blur)"
          fill="#354B34"
          opacity="0.28"
        >
          <path d="M 0 180 C -10 120, -14 70, -6 0 C 2 30, 8 85, 12 180 Z" />
          <ellipse cx="-46" cy="52" rx="64" ry="24" transform="rotate(-24 -46 52)" />
          <ellipse cx="48" cy="48" rx="60" ry="22" transform="rotate(26 48 48)" />
          <ellipse cx="-56" cy="112" rx="68" ry="24" transform="rotate(-12 -56 112)" />
          <ellipse cx="52" cy="108" rx="62" ry="22" transform="rotate(18 52 108)" />
        </g>

        {/* Subtle tactile plaster grain overlay */}
        <rect x="0" y="0" width="1440" height="900" filter="url(#wall-grain)" opacity="0.65" />
      </svg>
    </div>
  );
}
