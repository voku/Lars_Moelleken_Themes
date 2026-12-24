import {noise} from './seams';

/** Worlds whose backdrop is mostly texture. Their colours come from styles/scenes.css. */

export const RetroScene = () => <div className="dos-desktop" />;

export function ArchitectScene() {
  const zones = ['1', '2', '3', '4', '5', '6', '7', '8'];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
  return (
    <div className="drawing-sheet">
      <div className="drawing-zones">{zones.map((z) => <span key={z}>{z}</span>)}</div>
      <div className="drawing-rows">{rows.map((r) => <span key={r}>{r}</span>)}</div>
    </div>
  );
}

export function PhpScene() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="scene-svg">
      <defs>
        <linearGradient id="php-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c3260" />
          <stop offset="1" stopColor="#5c69a6" />
        </linearGradient>
      </defs>
      <rect y="-900" width="1600" height="901" fill="#2c3260" />
      <rect width="1600" height="900" fill="url(#php-sky)" />
      <circle cx="1130" cy="330" r="250" fill="#6f7bb5" opacity=".55" />
      <circle cx="1130" cy="330" r="190" fill="#8892bf" opacity=".6" />
      <path d="M0 640C240 560 420 600 640 640S1120 540 1600 620V900H0Z" fill="#475289" />
      <path d="M0 740C300 660 620 760 900 720S1380 660 1600 740V900H0Z" fill="#3b4575" />
      <path d="M0 830C340 780 700 850 1000 820S1460 790 1600 830V900H0Z" fill="#2f3862" />
    </svg>
  );
}

export const ResumeScene = () => <div className="desk" />;

const contours = [
  {cx: 260, cy: 250, rings: 11, step: 34, seed: 3},
  {cx: 1330, cy: 620, rings: 13, step: 38, seed: 9},
  {cx: 850, cy: 980, rings: 8, step: 44, seed: 15},
].flatMap(({cx, cy, rings, step, seed}) =>
  Array.from({length: rings}, (_, ring) => {
    const points = Array.from({length: 72}, (_, i) => {
      const a = (i / 72) * Math.PI * 2;
      const wobble = 1 + 0.16 * Math.sin(a * 3 + seed) + 0.09 * Math.sin(a * 5 + seed * 2 + ring * 0.25);
      const r = (ring + 1) * step * wobble;
      return `${(cx + Math.cos(a) * r * 1.35).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
    });
    return {d: `M${points.join('L')}Z`, bold: ring % 4 === 3};
  }),
);

const pins: [number, number][] = [[830, 92], [1090, 196], [1545, 118], [1520, 560], [1565, 850]];

export function IntelScene() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="scene-svg">
      <rect width="1600" height="900" fill="#191b12" />
      <g fill="none" stroke="#5d6442">
        {contours.map(({d, bold}, i) => (
          <path key={i} d={d} strokeWidth={bold ? 2 : 1} strokeOpacity={bold ? 0.6 : 0.42} />
        ))}
      </g>
      <g className="case-string">
        <path d={`M${pins.map((p) => p.join(' ')).join('L')}`} fill="none" stroke="#c22d20" strokeWidth="2" strokeOpacity=".75" />
        {pins.map(([x, y]) => (
          <g key={x}>
            <circle cx={x + 3} cy={y + 4} r="8" fill="#000" opacity=".4" />
            <circle cx={x} cy={y} r="8" fill="#e23b2c" />
            <circle cx={x - 2.5} cy={y - 2.5} r="2.4" fill="#ffb4a8" />
          </g>
        ))}
      </g>
    </svg>
  );
}

const services = ['portable-ascii', 'portable-utf8', 'anti-xss', 'stop-words', 'simple_html_dom', 'arrayy', 'html-min', 'phpstan', 'rector', 'phpunit', 'php-cs-fixer', 'composer'];
const bootLog = Array.from({length: 48}, (_, i) => `[  OK  ] Started ${services[Math.floor(noise(i) * services.length)]}.service`);

export function LinuxScene() {
  return (
    <>
      <pre className="boot-log">{bootLog.join('\n')}</pre>
      <div className="crt" />
    </>
  );
}
