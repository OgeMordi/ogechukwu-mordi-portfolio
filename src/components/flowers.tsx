/* Clean geometric florals, coloured from the blouse in Oge's portrait.
 * Pure SVG, no client JS. */

const PETAL = "M0 0 C -15 -10 -17 -34 0 -45 C 17 -34 15 -10 0 0 Z";

export function Blossom({
  size = 48,
  petal = "var(--coral)",
  center = "oklch(0.86 0.1 85)",
  petals = 5,
  rotate = 0,
  sticker = false,
  className,
  style,
}: {
  size?: number;
  petal?: string;
  center?: string;
  petals?: number;
  rotate?: number;
  /** white die-cut outline, for flowers stuck on folders */
  sticker?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const step = 360 / petals;
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="-52 -52 104 104"
      className={className}
      style={{ transform: `rotate(${rotate}deg)`, overflow: "visible", ...style }}
    >
      {sticker && (
        <g fill="white" stroke="white" strokeWidth="9" strokeLinejoin="round">
          {Array.from({ length: petals }, (_, i) => (
            <path key={i} d={PETAL} transform={`rotate(${i * step})`} />
          ))}
        </g>
      )}
      <g fill={petal}>
        {Array.from({ length: petals }, (_, i) => (
          <path key={i} d={PETAL} transform={`rotate(${i * step})`} />
        ))}
      </g>
      {/* soft inner highlight on each petal */}
      <g fill="white" opacity="0.28">
        {Array.from({ length: petals }, (_, i) => (
          <path key={i} d="M0 -8 C -6 -14 -6 -28 0 -34 C 6 -28 6 -14 0 -8 Z" transform={`rotate(${i * step})`} />
        ))}
      </g>
      <circle r="10.5" fill={center} />
      <g fill="oklch(0.55 0.09 60)" opacity="0.55">
        <circle cx="-3.5" cy="-2" r="1.6" />
        <circle cx="3" cy="-3.5" r="1.6" />
        <circle cx="1" cy="3.5" r="1.6" />
      </g>
    </svg>
  );
}

const LEAF = "M0 0 C -7 -6 -7 -20 0 -27 C 7 -20 7 -6 0 0 Z";

export function Sprig({
  height = 110,
  color = "var(--leaf)",
  flip = false,
  className,
  style,
}: {
  height?: number;
  color?: string;
  flip?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const leaves: [number, number, number][] = [
    [30, 98, -52],
    [31.5, 82, 50],
    [31, 64, -46],
    [32, 47, 44],
    [30.5, 30, -36],
    [30, 14, 18],
  ];
  return (
    <svg
      aria-hidden
      width={(height * 60) / 120}
      height={height}
      viewBox="0 0 60 120"
      className={className}
      style={{ transform: flip ? "scaleX(-1)" : undefined, overflow: "visible", ...style }}
    >
      <path d="M30 119 C 27 92 35 60 30 8" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {leaves.map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d={LEAF} fill={color} opacity={0.82 + (i % 2) * 0.12} />
          <path d="M0 -2 L0 -22" stroke="white" strokeOpacity="0.35" strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}

/** A small arrangement: two blossoms over a sprig. */
export function Posy({ className, scale = 1 }: { className?: string; scale?: number }) {
  return (
    <div aria-hidden className={`pointer-events-none ${className ?? "relative"}`} style={{ width: 120 * scale, height: 120 * scale }}>
      <Sprig height={104 * scale} className="absolute" style={{ left: 8 * scale, top: 0, transform: "rotate(-24deg)" }} />
      <Sprig height={80 * scale} color="var(--teal)" flip className="absolute" style={{ left: 54 * scale, top: 14 * scale, transform: "scaleX(-1) rotate(-30deg)" }} />
      <Blossom size={62 * scale} className="absolute" style={{ left: 30 * scale, top: 48 * scale }} rotate={12} />
      <Blossom size={40 * scale} petal="var(--pink-deep)" className="absolute" style={{ left: 4 * scale, top: 66 * scale }} rotate={-8} />
      <Blossom size={26 * scale} petal="var(--blue-deep)" petals={6} className="absolute" style={{ left: 78 * scale, top: 36 * scale }} />
    </div>
  );
}
