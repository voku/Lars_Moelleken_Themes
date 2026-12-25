import {useEffect, useState, type CSSProperties, type MouseEvent, type ReactNode} from 'react';
import {prefersReducedMotion} from '../lib/useWorlds';
import {BttfScene} from '../scenes/BttfScene';
import {Skyline} from '../scenes/CyberpunkScene';
import {ArchitectScene, LinuxScene, PhpScene, RetroScene} from '../scenes/QuietScenes';
import {themeIds, themes, type ThemeId, type WorldId} from '../themes';

/** The first word has as many letters as there are worlds, so every world starts with one of its own. */
const words = ['SOFTWARE', 'SYSTEMS', 'ARCHITECT'];

/** Share of the width that the slice under the pointer takes. */
const WIDE = 0.44;

const covers: Record<ThemeId, ReactNode> = {
  bttf: <BttfScene />,
  retro: <RetroScene />,
  architect: <ArchitectScene />,
  php: (
    <>
      <PhpScene />
      <svg className="cover-elephant" viewBox="0 0 240 180"><use href="#elephant" /></svg>
    </>
  ),
  resume: <div className="cover-paper" />,
  intel: <span className="cover-stamp">Declassified</span>,
  cyberpunk: <Skyline />,
  linux: <LinuxScene />,
};

/** Left edge of every slice, as a share of the width. */
function edgesOf(wide: number | null, share: number) {
  const count = themeIds.length;
  const narrow = wide === null ? 1 / count : (1 - share) / (count - 1);
  return themeIds.map((_, i) => narrow * i + (wide !== null && i > wide ? share - narrow : 0));
}

function Headline() {
  return (
    <svg className="prism-headline">
      {words.map((word, row) => (
        <g key={word} style={{'--row': row} as CSSProperties}>
          {[...word].map((letter, i) => (
            <text key={i} x={`${((i + 0.5) / word.length) * 100}%`}>{letter}</text>
          ))}
        </g>
      ))}
    </svg>
  );
}

/**
 * The same headline in eight worlds at once. Every world is a full-size picture that is moved in from
 * the right and covers the one before it, with its content moved back by as much. That leaves a slice
 * of each, and only transforms are animated.
 */
export function Prism({world, onEnter}: {world: WorldId; onEnter: (theme: ThemeId, event: MouseEvent) => void}) {
  const [wide, setWide] = useState<number | null>(null);
  const split = world === 'all';

  // Fan through the worlds once, to show that there is something to touch.
  useEffect(() => {
    if (!split || prefersReducedMotion()) return;
    const timers = [...themeIds, null].map((_, i) => setTimeout(() => setWide(i < themeIds.length ? i : null), 900 + i * 380));
    const stop = () => timers.forEach(clearTimeout);
    addEventListener('pointermove', stop, {once: true});
    addEventListener('keydown', stop, {once: true});
    return () => {
      stop();
      removeEventListener('pointermove', stop);
      removeEventListener('keydown', stop);
    };
  }, [split]);

  const edges = split ? edgesOf(wide, WIDE) : edgesOf(themeIds.indexOf(world), 1);

  return (
    <div className="prism" data-split={split || undefined} onPointerLeave={() => setWide(null)}>
      {themeIds.map((id, i) => (
        <div key={id} aria-hidden="true" className={`slice theme-${id}`} style={{'--x': `${edges[i] * 100}%`} as CSSProperties}>
          <div className="slice-picture">
            {covers[id]}
            <Headline />
          </div>
          <span className="slice-name">{themes[id].name}</span>
        </div>
      ))}
      {split && (
        <div role="group" aria-label="Put the whole page into one world">
          {themeIds.map((id, i) => (
            <button
              key={id}
              type="button"
              className="slice-button"
              style={{left: `${edges[i] * 100}%`, right: `${(1 - (edges[i + 1] ?? 1)) * 100}%`}}
              aria-label={themes[id].name}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setWide(i)}
              onFocus={() => setWide(i)}
              onBlur={() => setWide(null)}
              onClick={(event) => {
                setWide(null);
                onEnter(id, event);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
