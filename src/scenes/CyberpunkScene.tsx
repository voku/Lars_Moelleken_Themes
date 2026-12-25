import {noise} from './seams';

type Tower = {x: number; w: number; y: number; windows: [x: number, y: number, tone: number][]};

function skyline(seed: number, count: number, low: number, high: number, lit: number): Tower[] {
  const width = 1700 / count;
  return Array.from({length: count}, (_, i) => {
    const w = Math.round(width * (0.72 + noise(seed + i) * 0.5));
    const y = Math.round(low - noise(seed + i + 50) ** 1.6 * (low - high));
    const x = Math.round(i * width - 40);
    const windows: Tower['windows'] = [];
    for (let row = 0; row < (900 - y) / 22 - 1; row++) {
      for (let col = 0; col < Math.floor((w - 16) / 14); col++) {
        const n = noise(seed * 7 + i * 91 + row * 13 + col * 5.3);
        if (n < lit) windows.push([x + 10 + col * 14, y + 16 + row * 22, n / lit]);
      }
    }
    return {x, w, y, windows};
  });
}

const layers = [
  {towers: skyline(11, 22, 520, 180, 0), fill: '#3a1a4a'},
  {towers: skyline(31, 15, 640, 250, 0.16), fill: '#1c1230'},
  {towers: skyline(71, 11, 800, 420, 0.22), fill: '#0a0a0f'},
];

const tones = ['#fcee0a', '#00f0ff', '#ff2a6d', '#fcee0a'];

/** The two front rows as a low silhouette. */
export const Skyline = () => (
  <svg viewBox="0 200 1600 700" preserveAspectRatio="none" className="cover-skyline">
    {[1, 2].map((row) => (
      <path key={row} opacity={row === 1 ? 0.3 : 1} d={layers[row].towers.map((t) => `M${t.x} 900V${t.y}h${t.w}V900Z`).join('')} />
    ))}
  </svg>
);

const signs = [
  {x: 118, y: 330, text: 'PHP', color: '#00f0ff'},
  {x: 1398, y: 300, text: 'UTF8', color: '#ff2a6d'},
  {x: 1236, y: 470, text: 'XSS', color: '#fcee0a'},
];

export function CyberpunkScene() {
  return (
    <>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="scene-svg">
        <defs>
          <linearGradient id="cy-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#08080c" />
            <stop offset=".16" stopColor="#2a1350" />
            <stop offset=".5" stopColor="#c2216a" />
            <stop offset="1" stopColor="#0a0a0c" />
          </linearGradient>
        </defs>
        <rect y="-900" width="1600" height="901" fill="#08080c" />
        <rect width="1600" height="900" fill="url(#cy-sky)" />
        {layers.map(({towers, fill}, i) => (
          <g key={fill}>
            {towers.map((t) => (
              <path key={t.x} d={`M${t.x} 900V${t.y}h${t.w}V900Z`} fill={fill} />
            ))}
            {tones.map((tone, k) => (
              <path
                key={k}
                fill={tone}
                opacity={i === 1 ? 0.5 : 0.75}
                d={towers
                  .flatMap((t) => t.windows)
                  .filter(([, , n]) => Math.floor(n * tones.length) === k)
                  .map(([x, y]) => `M${x} ${y}h6v9h-6z`)
                  .join('')}
              />
            ))}
          </g>
        ))}
        {signs.map((s, i) => (
          <g key={s.text} className={i === 1 ? 'neon-broken' : undefined} fontFamily="Chakra Petch" fontWeight="700" fontSize="30" textAnchor="middle">
            <rect x={s.x} y={s.y} width="46" height={s.text.length * 34 + 18} fill="#0a0a0f" stroke={s.color} strokeWidth="3" />
            {[...s.text].map((char, k) => (
              <text key={k} x={s.x + 23} y={s.y + 36 + k * 34} fill={s.color}>
                {char}
              </text>
            ))}
          </g>
        ))}
      </svg>
      <div className="rain" />
      <div className="scene-shade" />
    </>
  );
}
