import {Section, SectionHead} from '../components/Section';
import {Typewriter} from '../components/Typewriter';
import {references, systemInfo} from '../content';
import type {ThemeId} from '../themes';

export function About({theme}: {theme: ThemeId}) {
  return (
    <Section id="about" theme={theme}>
      <SectionHead id="about" title={<Typewriter text="C:\> WHOAMI" />}>
        <p>Lars Moelleken is a seasoned German software developer specializing in PHP, backend systems, and open-source projects.</p>
      </SectionHead>

      <div className="about-panes">
        <div className="card pane">
          <h3>SYSTEM.INFO</h3>
          <dl>
            {systemInfo.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="card pane">
          <h3>REFERENCES.LNK</h3>
          <ul className="dir">
            {references.map((ref) => (
              <li key={ref.url}>
                <a href={ref.url} target="_blank" rel="noreferrer">
                  <span>{ref.name}</span>
                  <i aria-hidden="true" />
                  <span>{ref.host}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
