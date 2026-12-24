import {Section, SectionHead} from '../components/Section';
import {Shell} from '../components/Shell';
import type {ThemeId, ThemeMap} from '../themes';

export function Engineering({theme, onTravel}: {theme: ThemeId; onTravel: (map: ThemeMap) => void}) {
  return (
    <Section id="engineering" theme={theme}>
      <SectionHead id="engineering" title="Engineering">
        <p>This one is a working shell. Type help, or try world cyberpunk.</p>
      </SectionHead>
      <Shell onTravel={onTravel} />
      <footer className="site-footer">© {new Date().getFullYear()} Lars Moelleken. All systems operational.</footer>
    </Section>
  );
}
