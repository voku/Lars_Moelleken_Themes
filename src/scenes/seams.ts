import type {ThemeId} from '../themes';

export const SEAM_HEIGHT = 72;

/** Same input, same output, so scenery does not reshuffle on every render. */
export const noise = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

type Edge = [x: number, y: number][];

/** Stairs: every step keeps its height until the next one starts. */
const steps = (count: number, height: (i: number) => number): Edge =>
  Array.from({length: count}, (_, i) => i).flatMap((i): Edge => {
    const y = height(i);
    return [[(i / count) * 100, y], [((i + 1) / count) * 100, y]];
  });

const curve = (count: number, height: (t: number) => number): Edge =>
  Array.from({length: count + 1}, (_, i): [number, number] => [(i / count) * 100, height(i / count)]);

const edges: Partial<Record<ThemeId, Edge>> = {
  bttf: curve(24, (t) => 40 + 26 * Math.sin(t * 5.2) - 14 * Math.sin(t * 13)),
  retro: steps(40, (i) => Math.round(noise(i) * 4) * 16),
  php: curve(48, (t) => 34 + 34 * Math.cos(t * Math.PI * 2.4 + 0.6)),
  intel: curve(90, (t) => 30 + noise(t * 90) * 16 + 10 * Math.sin(t * 9)),
  cyberpunk: steps(34, (i) => Math.round((0.1 + noise(i + 7) * 0.9) * SEAM_HEIGHT)),
};

const toPolygon = (edge: Edge) =>
  `polygon(${edge.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(1)}px`).join(',')},100% 100%,0 100%)`;

/** The top edge with which a world cuts into the one above. Worlds without an entry start with a straight cut. */
export const seams: Partial<Record<ThemeId, string>> = Object.fromEntries(
  Object.entries(edges).map(([id, edge]) => [id, toPolygon(edge)]),
);
