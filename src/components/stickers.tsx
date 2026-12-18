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

export const stickers = [
  ["Smiley", Smile],
  ["Code window", Code],
  ["Pencil", Pencil],
  ["Flower", Flower],
] as const;
