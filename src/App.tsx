import {useEffect, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {Navbar} from './components/Navbar';
import {ThemeMatrix} from './components/ThemeMatrix';
import {WorldDock} from './components/WorldDock';
import {useWhereabouts} from './lib/useWhereabouts';
import {useWorlds} from './lib/useWorlds';
import {Scene} from './scenes/Scene';
import {About} from './sections/About';
import {Cybernetics} from './sections/Cybernetics';
import {Domains} from './sections/Domains';
import {Engineering} from './sections/Engineering';
import {Hero} from './sections/Hero';
import {OpenSource} from './sections/OpenSource';
import {Resume} from './sections/Resume';
import {WhyMe} from './sections/WhyMe';
import {sections, themes, tourMap, uniformMap, type ThemeMap, type WorldId} from './themes';

/** Neighbouring sections with the same theme share one backdrop, so a locked world has no seams. */
function groupScenes(map: ThemeMap) {
  const groups: {theme: WorldId; first: number; last: number}[] = [];
  sections.forEach(({id}, i) => {
    const previous = groups.at(-1);
    if (previous?.theme === map[id]) previous.last = i;
    else groups.push({theme: map[id], first: i, last: i});
  });
  return groups;
}

export default function App() {
  const {map, mode, travel} = useWorlds();
  const where = useWhereabouts();
  const [isConfiguring, setIsConfiguring] = useState(false);

  // The page is rendered after the browser looked for the #section in the address.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior: 'instant'});
  }, []);

  const skyTheme = map[where.top];
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themes[skyTheme].ground);
  }, [skyTheme]);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar theme={skyTheme} reading={where.reading} />
      <main>
        {groupScenes(map).map((group) => (
          <Scene key={`scene-${group.first}-${group.theme}`} {...group} />
        ))}
        <Hero
          theme={map.hero}
          onEnter={(theme, event) => travel(uniformMap(theme), event)}
          onLeave={(event) => travel(mode.kind === 'locked' ? tourMap : {...map, hero: 'all'}, event)}
        />
        <About theme={map.about} />
        <Domains theme={map.domains} />
        <OpenSource theme={map.opensource} />
        <Resume theme={map.resume} />
        <WhyMe theme={map.whyme} />
        <Cybernetics theme={map.cyberpunk} />
        <Engineering theme={map.engineering} onTravel={travel} />
      </main>
      <WorldDock theme={map[where.dock]} reading={map[where.reading]} hidden={where.reading === 'hero'} mode={mode} onTravel={travel} onConfigure={() => setIsConfiguring(true)} />
      {isConfiguring && <ThemeMatrix map={map} mode={mode} onTravel={travel} onClose={() => setIsConfiguring(false)} />}
    </MotionConfig>
  );
}
