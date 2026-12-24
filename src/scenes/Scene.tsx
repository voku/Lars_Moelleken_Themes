import {memo, useEffect, useRef, type ReactNode} from 'react';
import type {WorldId} from '../themes';
import {BttfScene} from './BttfScene';
import {CyberpunkScene} from './CyberpunkScene';
import {ArchitectScene, IntelScene, LinuxScene, PhpScene, ResumeScene, RetroScene} from './QuietScenes';
import {SEAM_HEIGHT, seams} from './seams';

const art: Record<WorldId, () => ReactNode> = {
  all: () => null, // The hero brings its own pictures
  bttf: BttfScene,
  retro: RetroScene,
  architect: ArchitectScene,
  php: PhpScene,
  resume: ResumeScene,
  intel: IntelScene,
  cyberpunk: CyberpunkScene,
  linux: LinuxScene,
};

/**
 * Backdrop behind one or more neighbouring sections. It spans their grid rows, and its picture
 * sticks to the viewport while they scroll by.
 */
export const Scene = memo(function Scene({theme, first, last}: {theme: WorldId; first: number; last: number}) {
  const ref = useRef<HTMLDivElement>(null);
  const Art = art[theme];
  const cutsIn = first > 0 && theme in seams;

  // Only the worlds on screen are animated.
  useEffect(() => {
    const scene = ref.current!;
    const observer = new IntersectionObserver(([entry]) => scene.toggleAttribute('data-live', entry.isIntersecting));
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`scene theme-${theme}`}
      style={{
        gridRow: `${first + 1} / ${last + 2}`,
        marginTop: cutsIn ? -SEAM_HEIGHT : 0,
        clipPath: cutsIn ? seams[theme as keyof typeof seams] : undefined,
      }}
    >
      <div className="scene-view">
        <Art />
      </div>
    </div>
  );
});
