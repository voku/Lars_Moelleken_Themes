import {useEffect, useId, useRef, useState} from 'react';
import {animate, useInView} from 'motion/react';
import {prefersReducedMotion} from '../lib/useWorlds';
import {noise} from '../scenes/seams';

type Point = [x: number, y: number];
type Cube = {x: number; y: number; z: number};

const N = 3;
const SIZE = 74;
const COS = Math.cos(Math.PI / 6);

const project = (x: number, y: number, z: number): Point => [360 + (x - y) * COS * SIZE, 330 + (x + y) * 0.5 * SIZE - z * SIZE];
const path = (points: Point[], close = true) => `M${points.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}${close ? 'Z' : ''}`;

const cubes: Cube[] = [];
for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) cubes.push({x, y, z});

/** The front top corner is the module that turns out to be deletable. */
const isDeletable = (c: Cube) => c.x === N - 1 && c.y === N - 1 && c.z === N - 1;

// Dependencies run between the visible faces: everything knows everything.
const visible = cubes.filter((c) => c.x === N - 1 || c.y === N - 1 || c.z === N - 1);
const tangle = Array.from({length: 26}, (_, i) => {
  const from = visible[Math.floor(noise(i + 3) * visible.length)];
  const to = visible[(visible.indexOf(from) + 4 + Math.floor(noise(i + 90) * (visible.length - 8))) % visible.length];
  return {from, to, bend: (noise(i + 40) - 0.5) * 130};
});

const layers = ['Storage', 'Domain', 'HTTP'];

const stages = [
  {until: 25, text: 'Everything depends on everything. Any change can break anything.'},
  {until: 60, text: 'Static analysis shows where the seams are. Cut them one at a time.'},
  {until: 90, text: 'Modules with clear borders. Each one can be changed on its own.'},
  {until: 101, text: 'The dashed module is gone, and nothing else noticed. That is deletable code.'},
];

export function Monolith() {
  const [progress, setProgress] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const run = useRef<ReturnType<typeof animate>>(undefined);
  const inView = useInView(ref, {once: true, amount: 0.35});
  const id = useId();

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) return setProgress(100);
    run.current = animate(0, 100, {duration: 3.2, delay: 0.5, ease: 'easeInOut', onUpdate: (v) => setProgress(Math.round(v))});
    return () => run.current?.stop();
  }, [inView]);

  const t = progress / 100;
  const gap = 0.52 * t;
  const deleted = Math.max(0, (t - 0.72) / 0.28);
  const place = (v: number) => (v - 1) * (1 + gap) - 0.5;
  const corner = (c: Cube): [number, number, number] => [
    place(c.x) + (isDeletable(c) ? deleted * 0.55 : 0),
    place(c.y) + (isDeletable(c) ? deleted * 0.55 : 0),
    place(c.z) + 0.5,
  ];
  const centre = (c: Cube): Point => {
    const [x, y, z] = corner(c);
    return project(x + (c.x === N - 1 ? 1 : 0.5), y + (c.y === N - 1 ? 1 : 0.5), z + (c.z === N - 1 ? 1 : 0.5));
  };
  const wires = tangle.slice(0, Math.round(tangle.length * Math.max(0, 1 - t * 1.45)));

  return (
    <div className="monolith" ref={ref}>
      <svg viewBox="-30 -26 780 690" role="img" aria-label="Isometric drawing of a solid block of code that separates into a grid of independent modules">
        {cubes.map((c) => {
          const [x, y, z] = corner(c);
          const gone = isDeletable(c);
          const p = (dx: number, dy: number, dz: number) => project(x + dx, y + dy, z + dz);
          return (
            <g key={`${c.x}${c.y}${c.z}`} className={gone && deleted > 0 ? 'cube cube-deleted' : 'cube'} style={gone ? {fillOpacity: 1 - deleted} : undefined}>
              <path className={`cube-top layer-${c.z}`} d={path([p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)])} />
              <path className={`cube-left layer-${c.z}`} d={path([p(0, 1, 1), p(1, 1, 1), p(1, 1, 0), p(0, 1, 0)])} />
              <path className={`cube-right layer-${c.z}`} d={path([p(1, 0, 1), p(1, 1, 1), p(1, 1, 0), p(1, 0, 0)])} />
            </g>
          );
        })}
        <g className="wires">
          {wires.map(({from, to, bend}, i) => {
            const [ax, ay] = centre(from);
            const [bx, by] = centre(to);
            return (
              <g key={i}>
                <path d={`M${ax} ${ay}Q${(ax + bx) / 2 + bend} ${(ay + by) / 2 - Math.abs(bend)} ${bx} ${by}`} />
                <circle cx={bx} cy={by} r="4" />
              </g>
            );
          })}
        </g>
        <g className="callouts" style={{opacity: Math.max(0, (t - 0.45) / 0.4)}}>
          {layers.map((name, z) => {
            const [x, y] = project(place(0), place(N - 1) + 1, place(z) + 1);
            return (
              <g key={name}>
                <path d={`M${x - 6} ${y}h-34`} />
                <circle cx={x - 6} cy={y} r="3" />
                <text x={x - 46} y={y + 6} textAnchor="end">{name}</text>
              </g>
            );
          })}
        </g>
      </svg>

      <div className="slider">
        <label htmlFor={id}>
          <span>Monolith</span>
          <span>Modules</span>
        </label>
        <input
          id={id}
          type="range"
          min="0"
          max="100"
          value={progress}
          aria-label="Modernization progress"
          aria-valuetext={`${progress} percent modernized`}
          onChange={(event) => {
            run.current?.stop();
            setProgress(Number(event.target.value));
          }}
        />
        <p>{stages.find((s) => progress < s.until)?.text}</p>
      </div>
    </div>
  );
}
