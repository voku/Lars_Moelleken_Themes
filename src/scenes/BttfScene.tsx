import {useEffect} from 'react';
import {motion, useMotionValue, useScroll, useSpring, useTransform} from 'motion/react';
import {prefersReducedMotion} from '../lib/useWorlds';
import {noise} from './seams';

const HORIZON = 540;
const VANISH = 800;

const stars = Array.from({length: 110}, (_, i) => ({
  x: noise(i) * 1600,
  y: noise(i + 200) ** 1.4 * (HORIZON - 90),
  r: 0.6 + noise(i + 400) * 1.5,
  o: 0.35 + noise(i + 600) * 0.65,
})).filter((s) => s.y < 90 || Math.abs(s.x - VANISH) > 400); // none behind the headline

const roadLines = Array.from({length: 15}, (_, i) => VANISH + (i - 7) * 330);
const crossLines = Array.from({length: 11}, (_, i) => HORIZON + 360 * ((i + 1) / 11) ** 2.3);

/** A burning tyre track: curved tongues of fire that grow with the perspective towards the viewer. */
function flames(end: number, width: number, height: number, seed: number) {
  const at = (t: number, side: number) => [VANISH + (end - VANISH + side * width) * t, HORIZON + 380 * t];
  const n = 30;
  let d = '';
  for (let i = 0; i < n; i++) {
    const t = ((i + 1) / n) ** 1.35;
    const [x, y] = at(t, (noise(i + seed) - 0.5) * 0.7);
    const h = height * t * (0.5 + noise(i * 1.7 + seed) * 0.7);
    const w = width * t * (0.55 + noise(i * 2.3 + seed) * 0.35);
    const lean = (noise(i * 3.1 + seed) - 0.5) * w * 1.6;
    d +=
      `M${(x - w).toFixed(1)} ${y.toFixed(1)}` +
      `C${(x - w * 1.15).toFixed(1)} ${(y - h * 0.42).toFixed(1)} ${(x + lean - w * 0.15).toFixed(1)} ${(y - h * 0.5).toFixed(1)} ${(x + lean).toFixed(1)} ${(y - h).toFixed(1)}` +
      `C${(x + lean + w * 0.35).toFixed(1)} ${(y - h * 0.6).toFixed(1)} ${(x + w * 1.25).toFixed(1)} ${(y - h * 0.4).toFixed(1)} ${(x + w).toFixed(1)} ${y.toFixed(1)}` +
      `Q${x.toFixed(1)} ${(y + w * 0.5).toFixed(1)} ${(x - w).toFixed(1)} ${y.toFixed(1)}Z`;
  }
  return d;
}

const tracks = [-120, 170, 1430, 1720];

export function BttfScene() {
  const pointer = useMotionValue(0);
  const drift = useSpring(pointer, {stiffness: 60, damping: 18});
  const near = useTransform(drift, (v) => v * 10);
  const far = useTransform(drift, (v) => v * -14);

  // The trails burn out on the way down, so nothing below the hero has to be read through fire.
  const {scrollY} = useScroll();
  const burning = useTransform(scrollY, (y) => Math.max(0, Math.min(1, 1.6 - (y / innerHeight) * 2)));
  const lit = useTransform(burning, (v) => (v > 0 ? 'inline' : 'none'));
  const dusk = useTransform(burning, (v) => (1 - v) * 0.6);

  useEffect(() => {
    if (prefersReducedMotion() || !matchMedia('(pointer: fine)').matches) return;
    const follow = (event: PointerEvent) => pointer.set(event.clientX / innerWidth - 0.5);
    addEventListener('pointermove', follow, {passive: true});
    return () => removeEventListener('pointermove', follow);
  }, [pointer]);

  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="scene-svg">
      <defs>
        <linearGradient id="bttf-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07041a" />
          <stop offset=".5" stopColor="#1d0b45" />
          <stop offset=".82" stopColor="#6a1467" />
          <stop offset="1" stopColor="#ff6a3d" />
        </linearGradient>
        <radialGradient id="bttf-glow">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity=".95" />
          <stop offset=".25" stopColor="#ff9d4d" stopOpacity=".55" />
          <stop offset="1" stopColor="#ff3d7f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bttf-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a1248" />
          <stop offset=".25" stopColor="#1a0a36" />
          <stop offset="1" stopColor="#0b0620" />
        </linearGradient>
        <linearGradient id="bttf-outer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset=".5" stopColor="#ff7a1a" />
          <stop offset="1" stopColor="#e0245e" />
        </linearGradient>
        <linearGradient id="bttf-inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".6" stopColor="#ffe27a" />
          <stop offset="1" stopColor="#ffb02e" />
        </linearGradient>
      </defs>

      <rect y="-900" width="1600" height="901" fill="#07041a" />
      <rect width="1600" height={HORIZON} fill="url(#bttf-sky)" />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} className={i % 9 ? undefined : 'twinkle'} />
      ))}
      <ellipse cx={VANISH} cy={HORIZON} rx="620" ry="170" fill="url(#bttf-glow)" />

      <motion.g style={{x: far}}>
        <path d="M-40 540V470L90 428l120 34 130-58 150 62 110-26 120 52 60-8 V540Z" fill="#2a0d4a" />
        <path d="M900 540v-34l110-30 90 22 140-52 120 40 130-66 170 58V540Z" fill="#2a0d4a" />
        {/* The town square, waiting for 10:04 p.m. */}
        <g fill="#12062c">
          <path d="M1136 540V462h262v78Z" />
          <path d="M1186 462v-46l81-38 81 38v46Z" />
          <path d="M1231 392v-58h72v58Z" />
          <path d="M1225 334l42-34 42 34Z" />
          <path d="M1264 304v-52h6v52Z" />
        </g>
        <g fill="#ffcf70" opacity=".85">
          {[1152, 1176, 1200, 1316, 1340, 1364].map((x) => (
            <path key={x} d={`M${x} 482h12v26h-12z`} />
          ))}
          <path d="M1252 498h30v42h-30z" />
        </g>
        <circle cx="1267" cy="362" r="19" fill="#fff3cf" />
        <path d="M1267 362 1258 354M1267 362 1270 347" stroke="#12062c" strokeWidth="2.6" strokeLinecap="round" />
        <path className="lightning" d="M1392 -20 1338 74l26 6-52 74 28 4-73 96" fill="none" stroke="#e6f6ff" strokeWidth="5" strokeLinejoin="bevel" />
        <rect className="lightning" y="-900" width="1600" height={HORIZON + 900} fill="#8fd8ff" fillOpacity=".12" />
      </motion.g>

      <rect y={HORIZON} width="1600" height="361" fill="url(#bttf-road)" />
      <motion.g style={{x: near}}>
        <g stroke="#ff4df4" strokeOpacity=".34" strokeWidth="1.5">
          {roadLines.map((x) => (
            <path key={x} d={`M${VANISH} ${HORIZON}L${x} 900`} />
          ))}
          {crossLines.map((y) => (
            <path key={y} d={`M-100 ${y}H1700`} />
          ))}
        </g>
        <motion.g style={{opacity: burning, display: lit}}>
          {tracks.map((end, i) => (
            <g key={end}>
              <path d={`M${VANISH} ${HORIZON}L${end - 70} 920H${end + 70}Z`} fill="#ff7a1a" opacity=".55" />
              <path className="flame flame-a" d={flames(end, 52, 230, i * 50)} fill="url(#bttf-outer)" />
              <path className="flame flame-b" d={flames(end, 52, 210, i * 50 + 25)} fill="url(#bttf-outer)" />
              <path d={flames(end, 26, 96, i * 50 + 9)} fill="url(#bttf-inner)" />
            </g>
          ))}
        </motion.g>
      </motion.g>
      <motion.rect y="-900" width="1600" height="1801" fill="#0b0620" style={{opacity: dusk}} />
    </svg>
  );
}
