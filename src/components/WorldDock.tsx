import type {CSSProperties} from 'react';
import {Route, SlidersHorizontal} from 'lucide-react';
import type {Origin} from '../lib/useWorlds';
import {themeIds, themes, tourMap, uniformMap, type ThemeMap, type WorldId, type WorldMode} from '../themes';

type Props = {
  /** Theme of the section behind the dock. */
  theme: WorldId;
  /** Theme of the section being read. */
  reading: WorldId;
  /** Out of the way while the hero, which offers the same choice, is on screen. */
  hidden: boolean;
  mode: WorldMode;
  onTravel: (map: ThemeMap, origin?: Origin) => void;
  onConfigure: () => void;
};

export function WorldDock({theme, reading, hidden, mode, onTravel, onConfigure}: Props) {
  return (
    <aside className={`dock theme-${theme}`} data-hidden={hidden || undefined} aria-label="Worlds">
      <button type="button" className="dock-tour" aria-label="Tour: every section in its own world" aria-pressed={mode.kind === 'tour'} data-name="Tour all worlds" onClick={(event) => onTravel(tourMap, event)}>
        <Route size={19} aria-hidden="true" /> <span>Tour</span>
      </button>
      <div className="dock-worlds">
        {themeIds.map((id) => (
          <button
            key={id}
            type="button"
            className="swatch"
            style={{'--from': themes[id].ground, color: themes[id].mark} as CSSProperties}
            aria-label={`Put the whole page into the ${themes[id].name} world`}
            aria-pressed={mode.kind === 'locked' && mode.theme === id}
            data-name={themes[id].name}
            data-here={reading === id || undefined}
            onClick={(event) => onTravel(uniformMap(id), event)}
          />
        ))}
      </div>
      <button type="button" className="dock-config" aria-label="Choose a world for each section" data-name="Mix your own" onClick={onConfigure}>
        <SlidersHorizontal size={19} aria-hidden="true" />
        <span>{themes[reading].name}</span>
      </button>
    </aside>
  );
}
