import {useEffect, useRef} from 'react';
import {Route, Shuffle, X} from 'lucide-react';
import type {Origin} from '../lib/useWorlds';
import {randomMap, sections, themeIds, themes, tourMap, uniformMap, type ThemeId, type ThemeMap, type WorldId, type WorldMode} from '../themes';

type Props = {map: ThemeMap; mode: WorldMode; onTravel: (map: ThemeMap, origin?: Origin) => void; onClose: () => void};

export function ThemeMatrix({map, mode, onTravel, onClose}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialog.current!.showModal();
  }, []);

  const row = (name: string, selected: WorldId | null, pick: (theme: ThemeId) => ThemeMap) => (
    <div className="matrix-row" role="group" aria-label={name} key={name}>
      <span aria-hidden="true">
        {name}
        {selected === 'all' && <small>{themes.all.name}</small>}
      </span>
      <div>
        {themeIds.map((id) => (
          <button
            key={id}
            type="button"
            style={{background: themes[id].ground, color: themes[id].mark}}
            aria-pressed={selected === id}
            onClick={(event) => onTravel(pick(id), event)}
          >
            {themes[id].name}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <dialog ref={dialog} className="matrix" aria-labelledby="matrix-title" onClose={onClose} onClick={(event) => event.target === dialog.current && dialog.current.close()}>
      <div className="matrix-body">
        <header>
          <h2 id="matrix-title">Worlds</h2>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()}>
            <X size={22} aria-hidden="true" />
          </button>
        </header>
        <div className="matrix-actions">
          <button type="button" aria-pressed={mode.kind === 'tour'} onClick={(event) => onTravel(tourMap, event)}>
            <Route size={18} aria-hidden="true" /> Tour: match the topic
          </button>
          <button type="button" onClick={(event) => onTravel(randomMap(), event)}>
            <Shuffle size={18} aria-hidden="true" /> Randomize
          </button>
        </div>
        {row('Whole page', mode.kind === 'locked' ? mode.theme : null, uniformMap)}
        <hr />
        {sections.map((s) => row(s.name, map[s.id], (theme) => ({...map, [s.id]: theme})))}
      </div>
    </dialog>
  );
}
