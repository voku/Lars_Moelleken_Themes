import {useRef, useState, type MouseEvent} from 'react';
import {WorldCards} from '../components/WorldCards';
import {compact, totalDownloads} from '../content';
import {themes, type ThemeId, type WorldId} from '../themes';

type Props = {
  theme: WorldId;
  onEnter: (theme: ThemeId, event: MouseEvent) => void;
  onLeave: (event: MouseEvent) => void;
};

export function Hero({theme, onEnter, onLeave}: Props) {
  /** The world being tried on. It dresses the headline only, the rest of the page stays as it is. */
  const [tried, setTried] = useState<ThemeId | null>(null);
  const hero = useRef<HTMLElement>(null);

  const leave = (event: MouseEvent) => {
    onLeave(event);
    // The button is gone now, so keyboard users continue at the first card.
    if (event.detail === 0) hero.current!.querySelector<HTMLElement>('.world')?.focus({preventScroll: true});
  };

  return (
    <section ref={hero} id="hero" className={`section theme-${theme}`} style={{gridRow: 1}} aria-labelledby="hero-title">
      <div className={`hero-stage theme-${tried ?? theme}`}>
        <div className="wrap">
          <p className="hero-name">Lars Moelleken (voku)</p>
          <div className="hero-headline">
            <h1 id="hero-title">
              <span><span>Senior PHP </span><span>Developer </span></span>
              <span><span>&amp; Software </span><span>Architect</span></span>
            </h1>
          </div>
          <div className="hero-lead">
            <p>Specializing in legacy modernization, developer tooling, and maintainable engineering systems.</p>
            <p>Open Source Maintainer ({compact(totalDownloads)} downloads), Engineering Workflow Designer</p>
          </div>
        </div>
      </div>
      <WorldCards world={theme} onTry={setTried} onEnter={onEnter} />
      <div className="wrap hero-hint">
        {theme === 'all' ? (
          <p>One page, eight worlds. Pick one to put the whole page into it.</p>
        ) : (
          <>
            <p>The page is in the {themes[theme].name} world.</p>
            <button type="button" className="button" onClick={leave}>Back to all eight</button>
          </>
        )}
      </div>
    </section>
  );
}
