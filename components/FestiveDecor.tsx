function Bauble({
  x,
  y,
  r,
  fill,
  cap = "#c4a46a",
}: {
  x: number;
  y: number;
  r: number;
  fill: string;
  cap?: string;
}) {
  return (
    <g>
      <line x1={x} y1={y - r - 10} x2={x} y2={y - r} stroke="#c4a46a" strokeWidth="1" />
      <rect x={x - 2.2} y={y - r - 2.4} width="4.4" height="3.2" rx="0.6" fill={cap} />
      <circle cx={x} cy={y} r={r} fill={fill} />
      <circle cx={x - r * 0.28} cy={y - r * 0.28} r={r * 0.22} fill="rgba(255,255,255,0.38)" />
    </g>
  );
}

function NeedleCluster({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  const dir = flip ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${dir} 1)`} fill="#1f5a3d">
      <path d="M0 0 C 8 -7, 16 -8, 22 -2 C 14 -1, 8 2, 0 0 Z" fill="#246b48" />
      <path d="M2 3 C 10 -2, 18 -1, 24 6 C 15 5, 8 7, 2 3 Z" fill="#1b4d36" />
      <path d="M1 -4 C 7 -12, 15 -13, 20 -8 C 13 -7, 7 -5, 1 -4 Z" fill="#2d7a52" />
    </g>
  );
}

export function HeaderGarland() {
  return (
    <div className="landing-garland" aria-hidden="true">
      <svg viewBox="0 0 1200 64" preserveAspectRatio="none" role="presentation">
        <path
          d="M0 18 C 80 28, 140 10, 220 20 S 360 34, 460 18 S 620 8, 740 22 S 900 34, 1020 16 S 1140 10, 1200 20"
          fill="none"
          stroke="#1d4f38"
          strokeWidth="3.2"
        />
        <path
          d="M0 22 C 90 32, 150 14, 230 24 S 370 38, 470 22 S 630 12, 750 26 S 910 38, 1030 20 S 1140 14, 1200 24"
          fill="none"
          stroke="#2f6d4c"
          strokeWidth="1.4"
        />
        {[40, 120, 200, 290, 380, 470, 560, 650, 740, 830, 920, 1010, 1100].map((x, index) => (
          <NeedleCluster key={x} x={x} y={16 + (index % 3)} flip={index % 2 === 1} />
        ))}
        <Bauble x={150} y={46} r={7} fill="#8d1f2d" />
        <Bauble x={340} y={50} r={6.5} fill="#c4a46a" />
        <Bauble x={530} y={45} r={7.2} fill="#e6d3a4" />
        <Bauble x={720} y={50} r={6.4} fill="#8d1f2d" />
        <Bauble x={910} y={46} r={7} fill="#c4a46a" />
        <Bauble x={1080} y={49} r={6.2} fill="#e6d3a4" />
      </svg>
    </div>
  );
}

export function HeroCorners() {
  return (
    <>
      <svg className="hero-corner hero-corner-left" viewBox="0 0 180 120" aria-hidden="true">
        <path d="M0 8 C 40 18, 70 6, 110 22 C 78 28, 42 24, 8 34" fill="none" stroke="#1d4f38" strokeWidth="3" />
        <NeedleCluster x={18} y={16} />
        <NeedleCluster x={48} y={12} flip />
        <NeedleCluster x={78} y={18} />
        <NeedleCluster x={28} y={30} />
        <NeedleCluster x={62} y={28} flip />
        <Bauble x={34} y={52} r={7} fill="#8d1f2d" />
        <Bauble x={64} y={56} r={6.2} fill="#c4a46a" />
        <Bauble x={92} y={48} r={5.8} fill="#e6d3a4" />
      </svg>
      <svg className="hero-corner hero-corner-right" viewBox="0 0 180 120" aria-hidden="true">
        <path d="M180 8 C 140 18, 110 6, 70 22 C 102 28, 138 24, 172 34" fill="none" stroke="#1d4f38" strokeWidth="3" />
        <NeedleCluster x={150} y={16} flip />
        <NeedleCluster x={120} y={12} />
        <NeedleCluster x={90} y={18} flip />
        <NeedleCluster x={140} y={30} flip />
        <NeedleCluster x={108} y={28} />
        <Bauble x={146} y={52} r={7} fill="#c4a46a" />
        <Bauble x={116} y={56} r={6.2} fill="#8d1f2d" />
        <Bauble x={88} y={48} r={5.8} fill="#e6d3a4" />
      </svg>
      <svg className="hero-snow" viewBox="0 0 800 360" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        {[
          [70, 48],
          [160, 120],
          [250, 36],
          [340, 180],
          [430, 70],
          [520, 210],
          [610, 42],
          [700, 150],
          [120, 250],
          [480, 280],
          [640, 300],
          [300, 310],
        ].map(([x, y], index) => (
          <g key={`${x}-${y}`} opacity={index % 3 === 0 ? 0.34 : 0.2} fill="#f0d7a4">
            <circle cx={x} cy={y} r={index % 2 === 0 ? 1.6 : 1.1} />
            {index % 4 === 0 ? (
              <path
                d={`M${x} ${y - 6} V${y + 6} M${x - 6} ${y} H${x + 6} M${x - 4} ${y - 4} L${x + 4} ${y + 4} M${x + 4} ${y - 4} L${x - 4} ${y + 4}`}
                stroke="#f0d7a4"
                strokeWidth="0.8"
              />
            ) : null}
          </g>
        ))}
      </svg>
    </>
  );
}

export function DiscountSprig() {
  return (
    <svg className="discount-sprig" viewBox="0 0 92 36" aria-hidden="true">
      <path d="M4 16 C 24 8, 40 22, 62 12 C 74 8, 84 14, 90 10" fill="none" stroke="#1d4f38" strokeWidth="2" />
      <NeedleCluster x={10} y={12} />
      <NeedleCluster x={32} y={14} flip />
      <NeedleCluster x={54} y={10} />
      <Bauble x={28} y={28} r={4.4} fill="#8d1f2d" />
      <Bauble x={50} y={27} r={4} fill="#c4a46a" />
    </svg>
  );
}
