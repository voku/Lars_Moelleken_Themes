import {noise} from './seams';

const HORIZON = 560;
const VANISH = 800;

const stars = Array.from({length: 120}, (_, i) => ({
  x: noise(i) * 1600,
  y: noise(i + 200) ** 1.4 * (HORIZON - 90),
  r: 0.6 + noise(i + 400) * 1.5,
  o: 0.35 + noise(i + 600) * 0.65,
}));

const roadLines = Array.from({length: 19}, (_, i) => VANISH + (i - 9) * 330);
const crossLines = Array.from({length: 11}, (_, i) => HORIZON + 340 * ((i + 1) / 11) ** 2.3);

export function BttfScene() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="scene-svg">
      <defs>
        <linearGradient id="bttf-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07041a" />
          <stop offset=".5" stopColor="#1d0b45" />
          <stop offset=".82" stopColor="#6a1467" />
          <stop offset="1" stopColor="#ff5a5a" />
        </linearGradient>
        <linearGradient id="bttf-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a1248" />
          <stop offset=".25" stopColor="#1a0a36" />
          <stop offset="1" stopColor="#0b0620" />
        </linearGradient>
      </defs>
      <rect y="-900" width="1600" height="901" fill="#07041a" />
      <rect width="1600" height={HORIZON} fill="url(#bttf-sky)" />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} className={i % 9 ? undefined : 'twinkle'} />
      ))}
      <path d="M-40 560V480L90 438l120 34 130-58 150 62 110-26 140 62 60-10 90 38 110-30 90 22 140-52 120 40 130-66 170 58V560Z" fill="#2a0d4a" />
      <rect y={HORIZON} width="1600" height="341" fill="url(#bttf-road)" />
      <g stroke="#ff4df4" strokeOpacity=".5" strokeWidth="1.5">
        {roadLines.map((x) => (
          <path key={x} d={`M${VANISH} ${HORIZON}L${x} 900`} />
        ))}
        {crossLines.map((y) => (
          <path key={y} d={`M0 ${y}H1600`} />
        ))}
      </g>
    </svg>
  );
}
