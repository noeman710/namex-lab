import { stickers } from "../stickers";

// Stroke the silhouette twice so the cut edge stays crisp at any scale.
function Cutout({ d, fill = "var(--accent)" }: { d: string; fill?: string }) {
  return (
    <>
      <path d={d} stroke="white" strokeWidth="19" fill="white" />
      <path d={d} fill={fill} />
    </>
  );
}

function Spark({
  x,
  y,
  size = 1,
  fill = "white",
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path
        className="method-spark"
        fill={fill}
        stroke="none"
        d="M0-28Q3-3 28 0Q3 3 0 28Q-3 3-28 0Q-3-3 0-28Z"
      />
    </g>
  );
}

function Discover() {
  return (
    <g transform="rotate(-11 210 160)">
      <Cutout d="M234 159 316 241Q337 264 316 282Q298 296 280 278L199 195Z" />
      <path d="M247 175 214 209M292 260l12 12" />
      <circle
        cx="177"
        cy="124"
        r="97"
        fill="white"
        stroke="white"
        strokeWidth="11"
      />
      <circle cx="177" cy="124" r="94" fill="var(--accent)" />
      <circle cx="177" cy="124" r="76" fill="var(--sweep-lime)" />
      <g className="method-eyes" fill="currentColor" stroke="none">
        <ellipse cx="158" cy="109" rx="7" ry="16" />
        <ellipse cx="195" cy="109" rx="7" ry="16" />
      </g>
      <path
        d="M132 136Q175 198 222 136m-97 5 13-11m78 0 13 11"
        strokeWidth="7"
      />
      <path d="M126 94Q136 76 156 69" stroke="white" strokeWidth="8" />
      <Spark x={298} y={99} fill="var(--sweep-pink)" />
      <Spark x={331} y={70} size={0.48} />
    </g>
  );
}

function Define() {
  return (
    <>
      <circle
        cx="185"
        cy="176"
        r="109"
        stroke="white"
        strokeWidth="20"
        fill="white"
      />
      {[109, 83, 56, 28].map((r, i) => (
        <circle
          key={r}
          cx="185"
          cy="176"
          r={r}
          fill={
            i === 3 ? "var(--sweep-pink)" : i % 2 ? "white" : "var(--accent)"
          }
        />
      ))}
      <g className="method-dart">
        <Cutout
          d="M185 176 274 91 278 56 319 22 315 55 353 55 309 94 280 99Z"
          fill="var(--sweep-pink)"
        />
        <path d="M185 176 315 55M188 150l-3 26 26-3" strokeWidth="8" />
      </g>
      <Spark x={88} y={57} size={0.77} fill="var(--sweep-yellow)" />
      <Spark x={322} y={213} size={0.65} />
    </>
  );
}

function Design() {
  const Pencil = stickers[2][1];
  return (
    <>
      <g transform="rotate(-9 206 164)">
        <Cutout d="M112 62H291Q307 62 307 78V247Q307 263 291 263H112Q96 263 96 247V78Q96 62 112 62Z" />
        <path d="M96 100H307" />
        {[119, 138, 157].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="81"
            r="5"
            fill="currentColor"
            stroke="none"
          />
        ))}
        <path d="M125 226Q135 152 204 161T279 121" strokeWidth="6" />
        <path d="M149 154 258 168" strokeWidth="3" />
        {[154, 204, 254].map((x, i) => (
          <rect
            key={x}
            x={x - 7}
            y={147 + 7 * i}
            width="14"
            height="14"
            fill="white"
            strokeWidth="3"
          />
        ))}
      </g>
      <g className="method-pencil">
        <g
          transform="translate(189 142) rotate(-37) scale(.84)"
          stroke="none"
          fill="currentColor"
        >
          <svg width="260" height="70" overflow="visible">
            <Pencil />
          </svg>
        </g>
      </g>
      <Spark x={62} y={107} fill="var(--sweep-lime)" size={0.7} />
      <Spark x={351} y={221} size={0.95} />
    </>
  );
}

function Engineer() {
  const Code = stickers[1][1];
  return (
    <>
      <g
        transform="translate(69 79) rotate(-8 132 95) scale(1.23)"
        stroke="none"
        fill="currentColor"
      >
        <svg width="216" height="158" overflow="visible">
          <Code />
        </svg>
      </g>
      <g className="method-pointer">
        <Cutout d="M269 174 366 211 331 224 352 254 327 271 305 237 282 266Z" />
        <Spark x={302} y={211} size={0.55} fill="currentColor" />
      </g>
      <Spark x={309} y={45} size={0.76} fill="var(--sweep-lime)" />
      <Spark x={345} y={65} size={0.48} />
    </>
  );
}

function Launch() {
  return (
    <>
      <g transform="translate(205 158) rotate(39)">
        <g className="method-rocket">
          <g className="method-flame">
            <Cutout
              d="M-29 71Q-44 98 0 150Q44 98 29 71Z"
              fill="var(--sweep-orange)"
            />
            <path
              d="M-14 78Q-19 94 0 119Q19 94 14 78"
              fill="var(--sweep-yellow)"
              stroke="none"
            />
          </g>
          <Cutout
            d="M-48 8Q-96 23-90 94L-41 63H41L90 94Q96 23 48 8Z"
            fill="var(--sweep-pink)"
          />
          <rect x="-32" y="56" width="64" height="24" rx="6" fill="#b6a2ff" />
          <Cutout d="M0-143Q-79-77-41 61H41Q79-77 0-143Z" />
          <path d="M-35-91Q0-79 35-91M-45 38H45" />
          <circle cy="-28" r="32" fill="white" />
          <circle cy="-28" r="23" fill="currentColor" />
          <Spark x={0} y={-28} size={0.7} />
        </g>
      </g>
      <path d="M101 177 69 216M178 273l-17 21" stroke="white" />
      <Spark x={90} y={92} fill="var(--sweep-lime)" />
      <Spark x={334} y={183} size={0.8} />
    </>
  );
}

function Evolve() {
  return (
    <g transform="translate(210 160) rotate(-8) scale(.9) translate(-210 -146)">
      <Cutout
        d="M88 128H135V90H182V50H301Q320 50 320 69V253Q320 268 305 268H88Q73 268 73 253V143Q73 128 88 128Z"
        fill="white"
      />
      {[56, 94, 131, 174].map((h, i) => (
        <rect
          key={h}
          className="method-bar"
          style={{ animationDelay: `${i * 90}ms` }}
          x={93 + i * 55}
          y={246 - h}
          width="40"
          height={h}
          rx="8"
          fill={
            [
              "#b6a2ff",
              "var(--sweep-pink)",
              "var(--sweep-yellow)",
              "var(--accent)",
            ][i]
          }
        />
      ))}
      <path d="M91 246H304" />
      <g className="method-growth">
        <Cutout d="M75 151 152 75 181 104 244 41 224 21H300V97L279 76 181 174 152 145 109 187Z" />
      </g>
      <Spark x={93} y={56} size={0.85} fill="var(--sweep-pink)" />
      <Spark x={355} y={148} size={0.86} />
    </g>
  );
}

const illustrations = [Discover, Define, Design, Engineer, Launch, Evolve];

export function MethodSticker({ step }: { step: number }) {
  const Illustration = illustrations[step % illustrations.length];
  return (
    <svg
      className="method-diagram"
      viewBox="0 0 420 320"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="method-sticker">
        <Illustration />
      </g>
    </svg>
  );
}
