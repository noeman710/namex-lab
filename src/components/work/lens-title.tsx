export function LensTitle({ id, title }: { id: string; title: string }) {
  return (
    <span className="index-type">
      <span className="index-name">{title}</span>
      <svg className="lens-type" aria-hidden="true" focusable="false">
        <defs>
          <path id={id + "-baseline"} />
          <text id={id + "-letters"} textAnchor="middle" fill="currentColor">
            <textPath href={"#" + id + "-baseline"} startOffset="50%">
              {title}
            </textPath>
          </text>
        </defs>
        <g data-lens-projection>
          <use href={"#" + id + "-letters"} data-lens-ghost="far" />
          <use href={"#" + id + "-letters"} data-lens-ghost="near" />
          <use href={"#" + id + "-letters"} data-lens-face />
        </g>
      </svg>
    </span>
  );
}
