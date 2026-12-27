"use client";

/**
 * Lightweight architectural wireframe prism representing the 5 connected revenue engines.
 */
export function CrystalArtifact3D() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex h-[280px] w-full max-w-[380px] items-center justify-center sm:h-[340px]"
    >
      <svg viewBox="0 0 360 320" fill="none" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="sl-prism-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f2a93b" />
            <stop offset="50%" stopColor="#e04a3a" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>

        <g className="origin-center animate-[spin_36s_linear_infinite]">
          <circle cx="180" cy="160" r="126" stroke="#f2efe9" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="3 7" />
          <circle cx="180" cy="160" r="96" stroke="#e04a3a" strokeOpacity="0.34" strokeWidth="1" strokeDasharray="16 12" />
        </g>

        {/* Pentagon 5-engine wireframe lattice */}
        <g stroke="url(#sl-prism-stroke)" strokeWidth="1.4" strokeLinejoin="round">
          <polygon points="180,52 282,126 243,246 117,246 78,126" fill="#0d0c0c" fillOpacity="0.5" />
          <polygon points="180,98 238,140 216,208 144,208 122,140" stroke="#f2efe9" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="180" y1="52" x2="180" y2="98" />
          <line x1="282" y1="126" x2="238" y2="140" />
          <line x1="243" y1="246" x2="216" y2="208" />
          <line x1="117" y1="246" x2="144" y2="208" />
          <line x1="78" y1="126" x2="122" y2="140" />
          {/* Internal star connections */}
          <polyline points="180,98 216,208 122,140 238,140 144,208 180,98" stroke="#f2a93b" strokeOpacity="0.28" strokeWidth="0.9" />
        </g>

        {/* Five phase nodes */}
        <circle cx="180" cy="52" r="4" fill="#e04a3a" />
        <circle cx="282" cy="126" r="4" fill="#f2a93b" />
        <circle cx="243" cy="246" r="4" fill="#34d399" />
        <circle cx="117" cy="246" r="4" fill="#8ab4f8" />
        <circle cx="78" cy="126" r="4" fill="#e04a3a" />
      </svg>
    </div>
  );
}
