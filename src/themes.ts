export const themeIds = ['bttf', 'retro', 'architect', 'php', 'resume', 'intel', 'cyberpunk', 'linux'] as const;
export type ThemeId = (typeof themeIds)[number];

/** The hero can also show all of them at once, see components/Prism.tsx. */
export type WorldId = ThemeId | 'all';

/** `ground` and `mark` paint the swatches; everything else about a theme lives in styles/worlds.css. */
export const themes: Record<WorldId, {name: string; ground: string; mark: string}> = {
  all: {name: 'All eight', ground: '#0d0d11', mark: '#ffffff'},
  bttf: {name: 'BTTF', ground: '#0b0620', mark: '#ff4df4'},
  retro: {name: 'Retro', ground: '#0000a8', mark: '#ffff55'},
  architect: {name: 'Architect', ground: '#fbfcfd', mark: '#1d4ed8'},
  php: {name: 'PHP', ground: '#4f5b93', mark: '#e2e4f3'},
  resume: {name: 'Resume', ground: '#2a3444', mark: '#ffffff'},
  intel: {name: 'Intel', ground: '#191b12', mark: '#d8c69c'},
  cyberpunk: {name: 'Cyberpunk', ground: '#0a0a0c', mark: '#fcee0a'},
  linux: {name: 'Linux', ground: '#020602', mark: '#33ff66'},
};

export const sections = [
  {id: 'hero', name: 'Identity', theme: 'all'},
  {id: 'about', name: 'About', theme: 'retro'},
  {id: 'domains', name: 'Architecture', theme: 'architect'},
  {id: 'opensource', name: 'Open Source', theme: 'php'},
  {id: 'resume', name: 'Experience', theme: 'resume'},
  {id: 'whyme', name: 'Why Me', theme: 'intel'},
  {id: 'cyberpunk', name: 'Cybernetics', theme: 'cyberpunk'},
  {id: 'engineering', name: 'Engineering', theme: 'linux'},
] as const satisfies readonly {id: string; name: string; theme: WorldId}[];

export type SectionId = (typeof sections)[number]['id'];
export type ThemeMap = Record<Exclude<SectionId, 'hero'>, ThemeId> & {hero: WorldId};

export const isThemeId = (value: unknown): value is ThemeId => themeIds.includes(value as ThemeId);

const mapSections = (pick: (section: (typeof sections)[number]) => WorldId) =>
  Object.fromEntries(sections.map((s) => [s.id, pick(s)])) as ThemeMap;

/** Every section in the world that belongs to its topic. */
export const tourMap = mapSections((s) => s.theme);
export const uniformMap = (theme: ThemeId) => mapSections(() => theme);
export const randomMap = () => mapSections(() => themeIds[Math.floor(Math.random() * themeIds.length)]);

const isSame = (a: ThemeMap, b: ThemeMap) => sections.every((s) => a[s.id] === b[s.id]);

export type WorldMode = {kind: 'tour'} | {kind: 'locked'; theme: ThemeId} | {kind: 'custom'};

export function modeOf(map: ThemeMap): WorldMode {
  if (isSame(map, tourMap)) return {kind: 'tour'};
  if (map.hero !== 'all' && isSame(map, uniformMap(map.hero))) return {kind: 'locked', theme: map.hero};
  return {kind: 'custom'};
}
