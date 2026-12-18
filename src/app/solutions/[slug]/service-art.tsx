import { stickers } from "@/components/stickers";

export function Thread() {
  return (
    <svg
      className="brief-thread"
      viewBox="0 0 330 100"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="8" cy="58" r="7" fill="currentColor" />
      <g
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          pathLength="1"
          d="M8 58C70 56 118 8 96 5S19 90 61 90S167 3 121 12S66 95 116 85S170 9 143 15S90 98 147 93S204 19 181 26S133 90 184 76S229 20 210 32S201 59 234 58H320"
        />
        <path d="m302 39 21 19-21 19" />
      </g>
    </svg>
  );
}

export function Mark({ index }: { index: number }) {
  const shape = index % 4;
  return (
    <svg
      viewBox="-100 -100 200 200"
      className="capability-mark"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
    >
      {shape === 0 &&
        Array.from({ length: 16 }, (_, i) => (
          <ellipse key={i} rx="91" ry="39" transform={`rotate(${i * 11.25})`} />
        ))}
      {shape === 1 &&
        Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d="M-86 0 0-34 86 0 0 34Z"
            transform={`translate(0 ${(i - 4) * 14})`}
            fill="var(--stock)"
          />
        ))}
      {shape === 2 &&
        Array.from({ length: 12 }, (_, i) => (
          <rect
            key={i}
            x="-67"
            y="-67"
            width="134"
            height="134"
            rx="15"
            transform={`rotate(${i * 6}) scale(${1 - i * 0.067})`}
            strokeWidth={3 / (1 - i * 0.067)}
          />
        ))}
      {shape === 3 &&
        Array.from({ length: 13 }, (_, i) => (
          <ellipse
            key={i}
            rx="30"
            ry="67"
            transform={`rotate(-34) translate(${(i - 6) * 10} 0) rotate(${(i - 6) * 5})`}
          />
        ))}
    </svg>
  );
}

export function Handoff() {
  const Smile = stickers[0][1];
  return (
    <div className="handoff-art" aria-hidden="true">
      <div />
      <div />
      <div>
        <span>✳</span>
        <i />
        <i />
        <i />
        <i />
        <Smile />
      </div>
    </div>
  );
}
