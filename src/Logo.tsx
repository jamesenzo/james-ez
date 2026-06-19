type LogoProps = {
  size?: number;
  showText?: boolean;
  monochrome?: boolean;
  white?: boolean;
};

/**
 * Pinnacle Build Systems — monogram "PB" mark in the style of the gold
 * "Option B" design in the brief. Uses a linear gradient to mimic the
 * brushed-gold foil look. Optionally renders the stacked wordmark below.
 */
export function Logo({ size = 56, showText = true, monochrome = false, white = false }: LogoProps & { white?: boolean }) {
  const fill = monochrome ? "currentColor" : white ? "#ffffff" : "url(#pbGold)";

  return (
    <svg
      width={size}
      height={showText ? size * 1.85 : size}
      viewBox="0 0 220 205"
      xmlns="http://www.w3.org/2000/svg"
      className="select-none"
    >
      <defs>
        <linearGradient id="pbGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f3dfa6" />
          <stop offset="22%" stopColor="#e8c469" />
          <stop offset="50%" stopColor="#f7e48a" />
          <stop offset="78%" stopColor="#c99a3d" />
          <stop offset="100%" stopColor="#f3dfa6" />
        </linearGradient>
      </defs>

      {/* PB monogram */}
      <g fill="none" stroke={fill} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        {/* P stem */}
        <path d="M 55 32 L 55 128" />
        {/* P bowl (big curved arc) */}
        <path d="M 55 32 C 108 32, 120 72, 90 82 C 70 88, 55 78, 55 62" />
        {/* Swash that tails off the top of the P and flows into the B */}
        <path d="M 78 40 C 125 30, 150 55, 148 82 C 146 112, 118 112, 108 95" />
        {/* B upper bowl */}
        <path d="M 90 82 C 138 78, 150 110, 128 118 C 112 122, 90 112, 90 98" />
        {/* B lower bowl */}
        <path d="M 90 112 C 135 108, 158 140, 135 150 C 118 156, 90 148, 90 132" />
        {/* B stem */}
        <path d="M 90 98 L 90 150" />
      </g>

      {showText && (
        <g fontFamily="'Inter', sans-serif" fill={fill}>
          <text
            x="110"
            y="178"
            textAnchor="middle"
            fontSize="28"
            fontWeight="600"
            letterSpacing="6"
          >
            PINNACLE
          </text>
          {/* Decorative rules flanking the tag */}
          <line x1="16" y1="194" x2="70" y2="194" stroke={fill} strokeWidth="1" />
          <text
            x="110"
            y="200"
            textAnchor="middle"
            fontSize="10"
            letterSpacing="4"
            fontWeight="600"
          >
            BUILD SYSTEMS
          </text>
          <line x1="150" y1="194" x2="204" y2="194" stroke={fill} strokeWidth="1" />
        </g>
      )}
    </svg>
  );
}
