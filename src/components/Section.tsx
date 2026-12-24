import type {ReactNode} from 'react';
import {sections, type SectionId, type ThemeId} from '../themes';

export function Section({id, theme, children}: {id: SectionId; theme: ThemeId; children: ReactNode}) {
  const index = sections.findIndex((s) => s.id === id);
  return (
    <section id={id} className={`section theme-${theme}`} style={{gridRow: index + 1}} aria-labelledby={`${id}-title`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHead({id, title, children}: {id: SectionId; title: ReactNode; children?: ReactNode}) {
  return (
    <header className="section-head">
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </header>
  );
}
