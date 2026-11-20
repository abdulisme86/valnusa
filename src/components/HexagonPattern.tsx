export function HexagonPattern({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 420 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="valnusa-hex-grid"
          width="60"
          height="52"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M15 0L45 0L60 26L45 52L15 52L0 26Z"
            stroke="#20A9E8"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <circle cx="15" cy="0" r="1.5" fill="#20A9E8" fillOpacity="0.35" />
          <circle cx="45" cy="52" r="1.5" fill="#20A9E8" fillOpacity="0.35" />
        </pattern>
        <radialGradient id="valnusa-hex-fade" cx="65%" cy="50%" r="55%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="valnusa-hex-mask">
          <rect width="420" height="420" fill="url(#valnusa-hex-fade)" />
        </mask>
      </defs>
      <rect width="420" height="420" fill="url(#valnusa-hex-grid)" mask="url(#valnusa-hex-mask)" />
    </svg>
  );
}
