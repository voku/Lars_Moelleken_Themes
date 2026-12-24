import {Cpu, Layers, Wrench} from 'lucide-react';
import {Monolith} from '../components/Monolith';
import {Section, SectionHead} from '../components/Section';
import {domains} from '../content';
import type {ThemeId} from '../themes';

const icons = [Layers, Wrench, Cpu];

export function Domains({theme}: {theme: ThemeId}) {
  return (
    <Section id="domains" theme={theme}>
      <div className="domains">
        <div>
          <SectionHead id="domains" title="Architectural Domains">
            <p>Designing maintainable software systems and improving engineering workflows.</p>
          </SectionHead>
          {domains.map(({title, items}, i) => {
            const Icon = icons[i];
            return (
              <div className="domain" key={title}>
                <Icon size={28} aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
        <Monolith />
      </div>
    </Section>
  );
}
