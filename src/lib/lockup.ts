/** Archivo at weight 800: height of a capital, in em. */
const CAP = 0.7;
/** Space between the lines, as a share of the height of a capital. */
const GAP = 0.17;
/** The most that the last bit of a line may be spaced out, in em per letter. */
const LOOSE = 0.05;

/** [width axis, left edge of the ink, width of the ink], the latter two in em and measured with kerning. */
type Step = [number, number, number];
const metrics: Record<string, [Step, Step, Step]> = {
  SOFTWARE: [[62, 0.025, 3.925], [100, 0.044, 5.861], [125, 0.05, 7.299]],
  SYSTEMS: [[62, 0.025, 3.327], [100, 0.044, 4.925], [125, 0.05, 6.204]],
  ARCHITECT: [[62, 0, 4.086], [100, 0.008, 6.109], [125, 0.016, 7.6]],
  'SOFTWARE SYSTEMS': [[62, 0.025, 7.417], [100, 0.044, 11.068], [125, 0.05, 13.911]],
};

export type Line = {text: string; x: number; y: number; stretch: number; spacing: number};
export type Lockup = {size: number; cap: number; left: number; right: number; lines: Line[]};
type Area = {left: number; top: number; width: number; height: number};

/**
 * Sets the headline as one block: every line gets the same height and the same width. What differs is
 * how wide the letters are drawn, for which the font has an axis, so nothing is distorted.
 */
function set(texts: string[], {left, top, width, height}: Area): Lockup {
  const narrowest = Math.max(...texts.map((text) => metrics[text][0][2]));
  const widest = Math.min(...texts.map((text) => metrics[text][2][2] + LOOSE * (text.length - 1)));
  const tall = texts.length + (texts.length - 1) * GAP;

  const size = Math.min(height / (CAP * tall), width / narrowest);
  const cap = size * CAP;
  const em = Math.min(width / size, widest);
  const x = left + (width - em * size) / 2;
  const y = top + (height - cap * tall) / 2;

  const lines = texts.map((text, i) => {
    const [narrow, normal, wide] = metrics[text];
    const [from, to] = em < normal[2] ? [narrow, normal] : [normal, wide];
    const share = Math.min(1, (em - from[2]) / (to[2] - from[2]));
    const [stretch, bearing, ink] = from.map((value, k) => value + (to[k] - value) * share);
    return {
      text,
      x: x - bearing * size,
      y: y + cap * (1 + i * (1 + GAP)),
      stretch,
      spacing: ((em - ink) / (text.length - 1)) * size,
    };
  });
  return {size, cap, left: x, right: x + em * size, lines};
}

/** Three lines, or two where the area is so low that three would leave its sides empty. */
export function lockup(area: Area): Lockup {
  const three = set(['SOFTWARE', 'SYSTEMS', 'ARCHITECT'], area);
  return three.right - three.left > area.width * 0.8 ? three : set(['SOFTWARE SYSTEMS', 'ARCHITECT'], area);
}
