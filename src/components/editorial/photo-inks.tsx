// Five stops from carbon through a sticker ink to the paper highlight.
// Keep the project photography out of this palette.
const inks = {
  careers: ["100d12", "603024", "ff7047", "ffba83", "fff7e6"],
  journal: ["100e13", "813622", "ff952f", "ffdb65", "fff9e7"],
  lab: ["0e0b16", "493275", "9771ff", "cebaff", "fff9ff"],
  solutions: ["09091a", "3024cb", "5142ff", "9fbaff", "f5f8ff"],
  ledger: ["090a16", "252095", "7362ff", "c0baff", "fffaff"],
  fieldwork: ["101105", "535b1b", "a5cd40", "cbfa61", "ffffe6"],
  relay: ["140c13", "7d254d", "f85fa2", "ffabd0", "fff5ed"],
};

export function PhotoInks() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      style={{ position: "absolute" }}
    >
      {/* Match both direct and Next-optimized sources. */}
      <style>
        {Object.keys(inks)
          .map(
            (name) =>
              `img[src$="/images/portfolio/${name}.webp"],
          img[src*="%2Fimages%2Fportfolio%2F${name}.webp&"] {
            filter: url(#ink-${name});
          }`,
          )
          .join("\n")}
      </style>
      <defs>
        {Object.entries(inks).map(([name, stops]) => {
          const channel = (offset: number) =>
            stops
              .map((hex) => parseInt(hex.slice(offset, offset + 2), 16) / 255)
              .join(" ");
          return (
            <filter
              key={name}
              id={`ink-${name}`}
              colorInterpolationFilters="sRGB"
              x="0"
              y="0"
              width="100%"
              height="100%"
            >
              <feColorMatrix type="saturate" values="0.16" />
              <feComponentTransfer>
                <feFuncR type="table" tableValues={channel(0)} />
                <feFuncG type="table" tableValues={channel(2)} />
                <feFuncB type="table" tableValues={channel(4)} />
              </feComponentTransfer>
            </filter>
          );
        })}
      </defs>
    </svg>
  );
}
