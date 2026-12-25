import {useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode} from 'react';
import {lockup, type Lockup} from '../lib/lockup';
import {BttfScene} from '../scenes/BttfScene';
import {Skyline} from '../scenes/CyberpunkScene';
import {ArchitectScene, LinuxScene, PhpScene, RetroScene} from '../scenes/QuietScenes';
import {themeIds, themes, type ThemeId, type WorldId} from '../themes';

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
  intel: null,
  cyberpunk: <Skyline />,
  linux: <LinuxScene />,
};

/** Left edge of every slice, as a share of the width. */
function edgesOf(wide: number | null, share: number) {
  const count = themeIds.length;
  const narrow = wide === null ? 1 / count : (1 - share) / (count - 1);
  return themeIds.map((_, i) => narrow * i + (wide !== null && i > wide ? share - narrow : 0));
}

/** The letters are the same in every world. Only what they are made of changes, see styles/prism.css. */
function Headline({block}: {block: Lockup}) {
  const {cap, left, right, lines} = block;
  return (
    <svg className="prism-headline" style={{fontSize: block.size, '--unit': `${cap / 100}px`} as CSSProperties}>
      <g className="prism-guides">
        {lines.map(({text, y}) => (
          <path key={text} d={`M0 ${y - cap}H9999M0 ${y}H9999`} />
        ))}
        <path d={`M${left} 0V9999M${right} 0V9999`} />
      </g>
      {lines.map(({text, x, y, stretch, spacing}) => (
        <text key={text} x={x} y={y} style={{fontStretch: `${stretch}%`, letterSpacing: spacing}}>{text}</text>
      ))}
    </svg>
  );
}

/** Follows the size of the hero and sets the headline to fit. */
function useLockup() {
  const ref = useRef<HTMLDivElement>(null);
  const [block, setBlock] = useState<Lockup | null>(null);
  useLayoutEffect(() => {
    const fit = () => {
      const {clientWidth: width, clientHeight: height} = ref.current!;
      const side = Math.max(16, width * 0.032);
      const top = Math.max(20, height * 0.075);
      const bottom = Math.max(width < 1024 ? 96 : 46, height * 0.11);
      setBlock(lockup({left: side, top, width: width - 2 * side, height: height - top - bottom}));
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return {ref, block};
}

/**
 * The same headline in eight worlds at once. Every world is a full-size picture that is moved in from
 * the right and covers the one before it, with its content moved back by as much. That leaves a slice
 * of each, and only transforms are animated.
 */
export function Prism({world, onEnter}: {world: WorldId; onEnter: (theme: ThemeId, event: MouseEvent) => void}) {
  const [wide, setWide] = useState<number | null>(null);
  const split = world === 'all';

  // On arrival, one world after the other slides over the same headline. The buttons are in place from the start.
  const [arriving] = useState(split);
  const {ref, block} = useLockup();
  const edges = split ? edgesOf(wide, WIDE) : edgesOf(themeIds.indexOf(world), 1);

  return (
    <div ref={ref} className="prism" data-split={split || undefined} data-arriving={arriving || undefined} onPointerLeave={() => setWide(null)}>
      <svg className="prism-inks" aria-hidden="true">
        <linearGradient id="ink-bttf" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".25" stopColor="#ffe45c" />
          <stop offset=".58" stopColor="#ff8a3c" />
          <stop offset=".8" stopColor="#ff3d9a" />
        </linearGradient>
        <pattern id="ink-linux" width="6" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 0h6v3.6H0z" fill="#33ff66" />
          <path d="M0 3.6h6v1.4H0z" fill="#1fae46" />
        </pattern>
        {/* Rubber stamp: the ink did not reach the paper everywhere. */}
        <filter id="ink-stamp" x="0" y="0" width="1" height="1">
          <feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="3" seed="7" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -10 0 0 0 7.9" />
          <feComposite in="SourceGraphic" operator="in" />
        </filter>
      </svg>
      {themeIds.map((id, i) => (
        <div key={id} aria-hidden="true" className={`slice theme-${id}`} style={{'--x': `${edges[i] * 100}%`, '--i': i} as CSSProperties}>
          <div className="slice-picture">
            {covers[id]}
            {block && <Headline block={block} />}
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
