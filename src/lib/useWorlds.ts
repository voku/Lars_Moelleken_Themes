import {useCallback, useEffect, useState} from 'react';
import {flushSync} from 'react-dom';
import {isThemeId, modeOf, sections, tourMap, uniformMap, type ThemeMap} from '../themes';

const STORAGE_KEY = 'voku.worlds';

/** A shared link such as ?world=linux wins over what this browser remembers. */
function initialMap(): ThemeMap {
  const world = new URLSearchParams(location.search).get('world');
  if (isThemeId(world)) return uniformMap(world);
  if (world === 'tour') return tourMap;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (saved && sections.every((s) => isThemeId(saved[s.id]) || saved[s.id] === s.theme)) return saved;
  } catch {
    // Storage is blocked or holds something else: start with the tour.
  }
  return tourMap;
}

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Themes differ in height, so hold on to the section being read while the page changes around it. */
function keepPlace(change: () => void) {
  const middle = innerHeight * 0.4;
  const current = sections
    .map((s) => document.getElementById(s.id))
    .find((el) => el && el.getBoundingClientRect().bottom > middle);
  const before = current?.getBoundingClientRect();
  change();
  if (!current || !before || scrollY < 1) return;
  const after = current.getBoundingClientRect();
  const progress = (middle - before.top) / before.height;
  scrollBy({top: after.top + progress * after.height - middle, behavior: 'instant'});
}

export type Origin = {clientX: number; clientY: number};

export function useWorlds() {
  const [map, setMap] = useState(initialMap);

  useEffect(() => {
    const mode = modeOf(map);
    const url = new URL(location.href);
    if (mode.kind === 'locked') url.searchParams.set('world', mode.theme);
    else url.searchParams.delete('world');
    history.replaceState(null, '', url);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch {
      // Remembering the choice is a nicety; the page works without it.
    }
  }, [map]);

  /** Opens the new world as an iris from wherever the visitor clicked. The hero has a transition of its own. */
  const travel = useCallback((next: ThemeMap, origin?: Origin | 'hero') => {
    const change = () => keepPlace(() => flushSync(() => setMap(next)));
    if (origin === 'hero' || !document.startViewTransition || prefersReducedMotion()) return change();
    const root = document.documentElement.style;
    // Keyboard activation reports 0/0, so it opens from the middle.
    root.setProperty('--iris-x', `${origin?.clientX || innerWidth / 2}px`);
    root.setProperty('--iris-y', `${origin?.clientY || innerHeight / 2}px`);
    document.startViewTransition(change);
  }, []);

  return {map, mode: modeOf(map), travel};
}
