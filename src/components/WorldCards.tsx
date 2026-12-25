import type {MouseEvent, ReactNode} from 'react';
import {BttfScene} from '../scenes/BttfScene';
import {Skyline} from '../scenes/CyberpunkScene';
import {RetroScene} from '../scenes/QuietScenes';
import {themeIds, themes, type ThemeId, type WorldId} from '../themes';

const pictures: Record<ThemeId, ReactNode> = {
  bttf: <BttfScene />,
  retro: (
    <>
      <RetroScene />
      <span className="world-window">C:\&gt;_</span>
    </>
  ),
  architect: (
    <svg viewBox="0 0 160 160" className="world-plan">
      <path className="plan-grid" d="M0 20H160M0 60H160M0 100H160M0 140H160M20 0V160M60 0V160M100 0V160M140 0V160" />
      <path className="plan-wall" d="M32 34H128V126H92M72 126H32V34M32 82H70M90 82H128M80 34V58" />
      <path className="plan-door" d="M72 126a20 20 0 0 1 20-20v20" />
    </svg>
  ),
  php: <svg viewBox="0 0 240 180" className="world-elephant"><use href="#elephant" /></svg>,
  resume: (
    <span className="world-paper">
      <i /><i /><i /><i /><i /><i />
    </span>
  ),
  intel: <span className="world-stamp">Top secret</span>,
  cyberpunk: <Skyline />,
  linux: <span className="world-boot">{'[ OK ] php\n[ OK ] phpunit\n[ OK ] phpstan\n[ OK ] rector\n\n$ whoami\nvoku'}</span>,
};

type Props = {
  world: WorldId;
  onTry: (theme: ThemeId | null) => void;
  onEnter: (theme: ThemeId, event: MouseEvent) => void;
};

/** One card per world. Pointing at one tries it on in the hero, pressing it puts the whole page into it. */
export function WorldCards({world, onTry, onEnter}: Props) {
  return (
    <div className="worlds" role="group" aria-label="Put the whole page into one world" onPointerLeave={() => onTry(null)}>
      {themeIds.map((id) => (
        <button
          key={id}
          type="button"
          className={`world theme-${id}`}
          aria-pressed={world === id}
          onPointerEnter={(event) => event.pointerType === 'mouse' && onTry(id)}
          onFocus={(event) => event.currentTarget.matches(':focus-visible') && onTry(id)}
          onBlur={() => onTry(null)}
          onClick={(event) => {
            onTry(null);
            onEnter(id, event);
          }}
        >
          <span className="world-picture" aria-hidden="true">{pictures[id]}</span>
          <span className="world-name">{themes[id].name}</span>
        </button>
      ))}
    </div>
  );
}
