import {useEffect, useRef, useState} from 'react';
import {useInView} from 'motion/react';
import {prefersReducedMotion} from '../lib/useWorlds';

/** Types the text once it scrolls into view. The untyped rest already takes up its space, so nothing jumps. */
export function Typewriter({text, speed = 90}: {text: string; speed?: number}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {once: true, amount: 'all'});
  const [length, setLength] = useState(() => (prefersReducedMotion() ? text.length : 0));

  useEffect(() => {
    if (!inView || length >= text.length) return;
    const timer = setTimeout(() => setLength(length + 1), speed);
    return () => clearTimeout(timer);
  }, [inView, length, text, speed]);

  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, length)}
        <span className="caret" />
        <span className="invisible">{text.slice(length)}</span>
      </span>
    </span>
  );
}
