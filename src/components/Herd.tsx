import {compact, projects, type Project} from '../content';

const RATIO = 240 / 180;
const largest = projects[0];

/** Area follows downloads, so height follows their square root. */
const heightOf = (p: Project, max: number) => Math.sqrt(p.downloads / largest.downloads) * max;

/** Side view facing left, drawn in a 240 × 180 box with its feet on the bottom edge. */
function ElephantShape() {
  return (
    <symbol id="elephant" viewBox="0 0 240 180">
      <path className="ele-shade" d="M104 112h32v66q-16 4-32 0ZM176 112h32v66q-16 4-32 0Z" />
      <path className="ele-line" d="M227 74q12 18 6 44" />
      <path className="ele-shade" d="M229 114l9 1-3 14-8-3Z" />
      <path className="ele-body" d="M72 44C96 18 140 12 176 20c36 8 56 34 56 68 0 20-4 32-8 44l-2 46q-18 4-36 0l-3-38c-20 6-50 6-70 0l-2 38q-18 4-36 0l-2-56Z" />
      <path className="ele-belly" d="M73 122c36 22 100 26 154 0l-3 12-2 44q-18 4-36 0l-3-38c-20 6-50 6-70 0l-2 38q-18 4-36 0Z" />
      <path className="ele-body" d="M104 60c0 30-18 46-40 48-10 1-17-2-22-6-4 14-5 30 1 40 4 6 12 5 13-2 1-5 9-5 9 1 0 15-14 23-26 18-22-9-24-44-19-72C22 54 34 18 66 18c24 0 38 18 38 42Z" />
      <path className="ele-crease" d="M22 98q9 5 17 4M21 112q8 4 15 4M22 126q8 3 15 2" />
      <path className="ele-tusk" d="M44 98c-3 12-14 19-25 17 8-4 12-11 13-21Z" />
      <path className="ele-ear" d="M70 30c20-14 50-10 58 14 8 26-6 58-28 62-18 3-30-14-34-34-3-16-4-36 4-42Z" />
      <circle className="ele-eye" cx="45" cy="56" r="4.2" />
      <path className="ele-nail" d="M72 178.6a5 7 0 0 1 10 0ZM84 179.4a5 7 0 0 1 10 0ZM166 178.6a5 7 0 0 1 10 0ZM178 179.4a5 7 0 0 1 10 0Z" />
    </symbol>
  );
}

function Elephant({project, x, ground, max, onPick}: {project: Project; x: number; ground: number; max: number; onPick: (slug: string) => void}) {
  const height = heightOf(project, max);
  const width = height * RATIO;
  return (
    <g className="elephant" onClick={() => onPick(project.slug)}>
      <ellipse cx={x + width / 2} cy={ground} rx={width * 0.46} ry={Math.max(2, height * 0.035)} className="ele-shadow" />
      <use href="#elephant" x={x} y={ground - height} width={width} height={height} />
      {project === largest ? (
        <g className="ele-flank">
          <text x={x + width * 0.735} y={ground - height * 0.56} fontSize={max * 0.125} fontWeight="700">{compact(project.downloads)}</text>
          <text x={x + width * 0.735} y={ground - height * 0.49} fontSize={max * 0.044}>{project.title}</text>
        </g>
      ) : (
        <g className="ele-label">
          <text x={x + width / 2} y={ground} dy="1.6em">{project.title}</text>
          <text x={x + width / 2} y={ground} dy="2.8em" fontWeight="700">{compact(project.downloads)}</text>
        </g>
      )}
    </g>
  );
}

const small = projects.slice(1, -1);

/** Lines up animals next to each other, with room for the name under each. */
function line(herd: Project[], max: number, from: number, slotOf: (width: number, p: Project) => number) {
  let x = from;
  return herd.map((project) => {
    const width = heightOf(project, max) * RATIO;
    const slot = slotOf(width, project);
    const at = x + (slot - width) / 2;
    x += slot;
    return {project, x: at};
  });
}

export function Herd({onPick}: {onPick: (slug: string) => void}) {
  const tiny = projects[projects.length - 1];
  const label = `Elephants drawn to scale by downloads: ${projects.map((p) => `${p.title} ${compact(p.downloads)}`).join(', ')}.`;
  return (
    <figure className="herd">
      <svg className="herd-defs" aria-hidden="true">
        <ElephantShape />
        <linearGradient id="herd-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".45" className="herd-earth" />
          <stop offset="1" className="herd-earth" stopOpacity="0" />
        </linearGradient>
      </svg>
      <svg viewBox="0 0 1200 560" className="herd-wide" role="img" aria-label={label}>
        <path className="herd-ground" d="M-400 500Q400 484 1600 500V700H-400Z" />
        <Elephant project={largest} x={568} ground={506} max={478} onPick={onPick} />
        <Elephant project={tiny} x={975} ground={510} max={478} onPick={onPick} />
        {line(small, 478, 0, (width, p) => Math.max(width + 6, p.title.length * 7.6 + 6)).map((e) => (
          <Elephant key={e.project.slug} {...e} ground={510} max={478} onPick={onPick} />
        ))}
      </svg>
      <svg viewBox="0 0 660 900" className="herd-tall" role="img" aria-label={label}>
        <path className="herd-ground" d="M-60 480Q300 464 720 480V1000H-60Z" />
        <Elephant project={largest} x={16} ground={486} max={472} onPick={onPick} />
        <Elephant project={tiny} x={446} ground={480} max={472} onPick={onPick} />
        {[0, 1].map((row) =>
          line(small.slice(row * 3, row * 3 + 3), 472, 0, () => 220).map((e) => (
            <Elephant key={e.project.slug} {...e} ground={640 + row * 180} max={472} onPick={onPick} />
          )),
        )}
      </svg>
      <figcaption>
        Drawn to scale: the bigger the elephant, the more downloads. {tiny.title} is really there, but at this scale it is a third of a pixel tall.
      </figcaption>
    </figure>
  );
}
