import {Section, SectionHead} from '../components/Section';
import {StaticAnalysis} from '../components/StaticAnalysis';
import type {ThemeId} from '../themes';

export function Cybernetics({theme}: {theme: ThemeId}) {
  return (
    <Section id="cyberpunk" theme={theme}>
      <SectionHead id="cyberpunk" title={<span className="glitch" data-text="Neuro-Link // System Upgrades">Neuro-Link // System Upgrades</span>}>
        <p>Injecting modern architecture into legacy mainframes. Elevating system performance and neutralizing technical debt.</p>
      </SectionHead>

      <StaticAnalysis />

      <div className="implants">
        <div className="card">
          <h3>Legacy Override</h3>
          <p>Refactoring monolithic PHP structures into modular, high-performance micro-services.</p>
          <ul className="exec">
            <li>PHP 5 to 8.x Migration</li>
            <li>Symfony Framework Integration</li>
            <li>Decoupling Business Logic</li>
          </ul>
        </div>
        <div className="card">
          <h3>Performance Implants</h3>
          <p>Optimizing database queries and implementing Redis caching layers for sub-millisecond response times. Creator of high-performance libraries like portable-utf8.</p>
        </div>
      </div>
    </Section>
  );
}
