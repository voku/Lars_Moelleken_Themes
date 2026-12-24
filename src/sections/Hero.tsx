import {Section} from '../components/Section';
import {TimeCircuits} from '../components/TimeCircuits';
import type {ThemeId} from '../themes';

export function Hero({theme}: {theme: ThemeId}) {
  return (
    <Section id="hero" theme={theme}>
      <div className="hero">
        <p className="hero-name">Lars Moelleken (voku)</p>
        <h1 id="hero-title">
          Software Systems <br />
          Architect
        </h1>
        <p className="hero-lead">
          Software Systems Architect specializing in legacy modernization, developer tooling, and maintainable engineering systems.
        </p>
        <ul className="hero-roles">
          <li>Open Source Maintainer</li>
          <li>Engineering Workflow Designer</li>
        </ul>
        <TimeCircuits />
      </div>
    </Section>
  );
}
