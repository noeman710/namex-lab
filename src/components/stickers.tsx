function Smile() {
  return (
    <svg viewBox="0 0 160 160">
      <circle
        cx="80"
        cy="80"
        r="75"
        fill="var(--sweep-lime)"
        stroke="white"
        strokeWidth="8"
      />
      <ellipse cx="61" cy="62" rx="7" ry="17" />
      <ellipse cx="99" cy="62" rx="7" ry="17" />
      <path
        d="M34 90 Q80 157 126 90 M28 96l12-11m80 0 12 11"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Code() {
  return (
    <svg viewBox="0 0 216 158" stroke="currentColor" strokeWidth="5">
      <rect
        x="6"
        y="6"
        width="204"
        height="146"
        rx="18"
        fill="#fff"
        stroke="#fff"
        strokeWidth="11"
      />
      <rect x="10" y="10" width="196" height="138" rx="15" fill="#b6a2ff" />
      <path d="M10 44H206" />
      {[30, 46, 62].map((x) => (
        <circle key={x} cx={x} cy="27" r="4" stroke="none" />
      ))}
      <path
        d="M75 73 48 95l27 21m66 0 27-21-27-22m-23-8-20 61"
        fill="none"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Pencil() {
  return (
    <svg viewBox="0 0 260 70" strokeLinejoin="round">
      <path
        d="M11 35 63 12H237Q249 12 249 24V46Q249 58 237 58H63Z"
        fill="white"
        stroke="white"
        strokeWidth="21"
      />
      <g stroke="currentColor" strokeWidth="4">
        <path
          d="M11 35 63 12H237Q249 12 249 24V46Q249 58 237 58H63Z"
          fill="#ff92bd"
        />
        <path d="M63 12H196V58H63L11 35Z" fill="#ffb222" />
        <path d="M63 12 75 25 63 35 75 46 63 58 11 35Z" fill="#ffe7c8" />
        <path d="m11 35 23-10v20zM75 25H195M75 46H195" />
        <path d="M196 12H216V58H196Z" fill="#c7bcff" />
      </g>
    </svg>
  );
}

function Flower() {
  return (
    <svg viewBox="0 0 180 180">
      {["white", "var(--sweep-pink)"].map((color, i) => (
        <g key={color} fill={color}>
          {Array.from({ length: 10 }, (_, j) => (
            <ellipse
              key={j}
              cx="90"
              cy="48"
              rx={i ? 19 : 26}
              ry={i ? 39 : 46}
              transform={`rotate(${36 * j} 90 90)`}
            />
          ))}
        </g>
      ))}
      <path d="M90 42Q94 86 138 90Q94 94 90 138Q86 94 42 90Q86 86 90 42Z" />
    </svg>
  );
}

function Star() {
  const shape =
    "M70 22Q84 -2 98 22L111 48 143 52Q164 55 149 71L125 94 131 127Q135 149 115 139L84 123 53 139Q33 149 37 127L43 94 19 71Q4 55 25 52L57 48Z";
  return (
    <svg viewBox="0 0 168 156" strokeLinejoin="round">
      <path d={shape} fill="white" stroke="white" strokeWidth="19" />
      <path
        d={shape}
        fill="var(--sweep-yellow)"
        stroke="currentColor"
        strokeWidth="4"
      />
      <ellipse cx="66" cy="73" rx="5" ry="11" />
      <path
        d="M93 75Q101 61 111 73M65 92Q85 115 105 91"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Orbit() {
  const ring =
    "M47 59C-10 63-3 95 100 95S210 63 153 59L155 72C194 77 149 82 100 82S6 77 45 72Z";
  return (
    <svg viewBox="0 0 200 150" strokeWidth="4" strokeLinejoin="round">
      <g transform="rotate(-18 100 75)">
        <g stroke="white" strokeWidth="18" fill="white">
          <circle cx="100" cy="75" r="55" />
          <path d={ring} />
        </g>
        <g stroke="currentColor">
          <circle cx="100" cy="75" r="55" fill="#b6a2ff" />
          <path d={ring} fill="var(--sweep-pink)" />
        </g>
        <path d="M87 34Q89 52 107 54Q89 56 87 74Q85 56 67 54Q85 52 87 34Z" />
        <circle cx="118" cy="46" r="4" />
        <circle cx="125" cy="61" r="2.5" />
      </g>
    </svg>
  );
}

function Pointer() {
  const arrow =
    "M43 43H57V55H70V67H83V79H96V91H109V104H86V117H98V140H74V128H63V113H55V125H43Z";
  const rays = "M43 22V10M23 31 13 21M20 51H9M63 30 74 19";
  return (
    <svg viewBox="0 0 124 152" strokeLinejoin="round" strokeLinecap="round">
      <g stroke="white" strokeWidth="18" fill="white">
        <path d={arrow} />
        <path d={rays} />
      </g>
      <path
        d={arrow}
        fill="var(--sweep-orange)"
        stroke="currentColor"
        strokeWidth="5"
      />
      <path d={rays} fill="none" stroke="currentColor" strokeWidth="6" />
    </svg>
  );
}

export const stickers = [
  ["Smiley", Smile],
  ["Code window", Code],
  ["Pencil", Pencil],
  ["Flower", Flower],
] as const;

// The loader and careers board have fixed positions for the original four.
export const trailStickers = [
  ...stickers,
  ["Winking star", Star],
  ["Orbit", Orbit],
  ["Pixel cursor", Pointer],
] as const;

export const menuStickers = {
  Smile,
  Code,
  Pencil,
  Flower,
  Star,
  Orbit,
  Pointer,
};
