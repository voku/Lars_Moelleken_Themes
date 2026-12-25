import {useRef, type MouseEvent} from 'react';
import {Prism} from '../components/Prism';
import {themes, type ThemeId, type WorldId} from '../themes';

type Props = {theme: WorldId; onEnter: (theme: ThemeId) => void; onSplit: () => void};

export function Hero({theme, onEnter, onSplit}: Props) {
  const hero = useRef<HTMLElement>(null);

  /** The pressed button disappears with the change, so keyboard users are taken to its counterpart. */
  const switchTo = (change: () => void, counterpart: string) => (event: MouseEvent) => {
    change();
    if (event.detail === 0) hero.current!.querySelector<HTMLElement>(counterpart)?.focus({preventScroll: true});
  };

  return (
    <section ref={hero} id="hero" className={`section theme-${theme}`} style={{gridRow: 1}} aria-labelledby="hero-title">
      <h1 id="hero-title" className="sr-only">Software Systems Architect</h1>
      <Prism world={theme} onEnter={(id, event) => switchTo(() => onEnter(id), '.hero-hint button')(event)} />
      <div className="wrap hero-text">
        <div>
          <p className="hero-name">Lars Moelleken (voku)</p>
          <p>Open Source Maintainer, Engineering Workflow Designer</p>
        </div>
        <p>Software Systems Architect specializing in legacy modernization, developer tooling, and maintainable engineering systems.</p>
        <div className="hero-hint">
          {theme === 'all' ? (
            <p>Same architect, eight worlds. Pick a slice to put the whole page into it.</p>
          ) : (
            <>
              <p>This is the {themes[theme].name} world.</p>
              <button type="button" className="button" onClick={switchTo(onSplit, `.slice-button[aria-label="${themes[theme].name}"]`)}>Back to all eight</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
