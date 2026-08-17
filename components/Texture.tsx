export function Texture({
    className = "",
    opacity = 0.05,
    color = "#FFFFFF",
  }: {
    className?: string;
    opacity?: number;
    color?: string;
  }) {
    return (
      <svg
        className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
        style={{ opacity }}
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="adams-texture"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            {/* Faint architectural grid lines */}
            <path 
              d="M64 0L64 64M0 64L64 64" 
              fill="none" 
              stroke={color} 
              strokeWidth="0.5" 
              strokeOpacity="0.2" 
            />
            {/* Crisp precision crosshairs at intersections */}
            <path 
              d="M62 64h4M64 62v4" 
              fill="none" 
              stroke={color} 
              strokeWidth="1.5" 
              strokeOpacity="0.8"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#adams-texture)" />
      </svg>
    );
  }