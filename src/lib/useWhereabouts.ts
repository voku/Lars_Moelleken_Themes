import {useEffect, useState} from 'react';
import {sections, type SectionId} from '../themes';

export type Whereabouts = {
  /** Section under the navigation bar, which borrows that section's theme. */
  top: SectionId;
  /** Section being read. */
  reading: SectionId;
  /** Section under the dock. */
  dock: SectionId;
};

const start: Whereabouts = {top: 'hero', reading: 'hero', dock: 'hero'};

function locate(): Whereabouts {
  const tops = sections.map((s) => document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity);
  const at = (y: number) => sections[Math.max(0, tops.filter((top) => top <= y).length - 1)].id;
  // The dock is a rail at half height on wide screens and a pill at the bottom otherwise, see styles/base.css.
  const dock = matchMedia('(min-width: 1024px)').matches ? innerHeight / 2 : innerHeight - 40;
  return {top: at(28), reading: at(innerHeight * 0.45), dock: at(dock)};
}

export function useWhereabouts(): Whereabouts {
  const [where, setWhere] = useState(start);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame ||= requestAnimationFrame(() => {
        frame = 0;
        const next = locate();
        setWhere((prev) => (prev.top === next.top && prev.reading === next.reading && prev.dock === next.dock ? prev : next));
      });
    };
    update();
    addEventListener('scroll', update, {passive: true});
    // Also fires when a theme change makes sections taller or shorter.
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', update);
      resize.disconnect();
    };
  }, []);

  return where;
}

export function goTo(id: SectionId) {
  document.getElementById(id)?.scrollIntoView();
  history.replaceState(null, '', `${location.pathname}${location.search}#${id}`);
}
