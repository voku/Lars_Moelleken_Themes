import {useEffect, useRef, useState} from 'react';
import {Building, Cpu, Eye, EyeOff, Globe, Layers, Puzzle, Users} from 'lucide-react';
import {useInView} from 'motion/react';
import {Section, SectionHead} from '../components/Section';
import {dossier} from '../content';
import type {ThemeId} from '../themes';

const icons = [Cpu, Globe, Building, Puzzle, Layers, Users];

/** The words stay in the document for search engines and screen readers; the bars only cover them. */
const redact = (text: string) =>
  text.split(/\[(.+?)\]/).map((part, i) => (i % 2 ? <span className="secret" key={i}>{part}</span> : part));

export function WhyMe({theme}: {theme: ThemeId}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {once: true, amount: 0.45});
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const timer = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(timer);
  }, [inView]);

  return (
    <Section id="whyme" theme={theme}>
      <div className="whyme-top">
        <SectionHead id="whyme" title="Why hire Lars?">
          <p>Not just a coder, but a builder of reliable, scalable, and future-proof systems.</p>
        </SectionHead>
        <button type="button" className="button" aria-pressed={open} onClick={() => setOpen(!open)}>
          {open ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
          {open ? 'Redact the file' : 'Declassify the file'}
        </button>
      </div>

      <div className="dossier" ref={ref} data-open={open || undefined}>
        {dossier.map(({title, desc}, i) => {
          const Icon = icons[i];
          return (
            <article className="card evidence" key={title}>
              <Icon size={26} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{redact(desc)}</p>
            </article>
          );
        })}
        <span className="stamp" aria-hidden="true">Declassified</span>
      </div>
    </Section>
  );
}
