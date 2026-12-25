import packagist from './data/packagist.json';

export const statsDate = packagist.fetchedAt;

export type Project = {
  slug: keyof typeof packagist.packages;
  title: string;
  desc: string;
  tags: string[];
  downloads: number;
  stars: number;
  repository: string;
};

const describe: Omit<Project, 'downloads' | 'stars' | 'repository'>[] = [
  {slug: 'portable-ascii', title: 'portable-ascii', desc: 'Performance optimized ASCII string manipulation functions.', tags: ['PHP', 'ASCII', 'Strings']},
  {slug: 'portable-utf8', title: 'portable-utf8', desc: 'Performance optimized (unicode) string functions for PHP.', tags: ['PHP', 'Unicode', 'Polyfill']},
  {slug: 'anti-xss', title: 'anti-xss', desc: 'Robust cross-site scripting (XSS) protection module.', tags: ['PHP', 'Security', 'XSS']},
  {slug: 'stop-words', title: 'Stop-Words', desc: 'Stop words list for different languages in PHP, JSON, and other formats.', tags: ['Data', 'NLP', 'JSON']},
  {slug: 'simple_html_dom', title: 'simple_html_dom', desc: 'PHP Simple HTML DOM Parser with advanced CSS selector support.', tags: ['PHP', 'DOM', 'Scraping']},
  {slug: 'arrayy', title: 'Arrayy', desc: 'Advanced array manipulation library, compatible with PHP 7/8.', tags: ['PHP', 'Collections', 'Data']},
  {slug: 'html-min', title: 'HtmlMin', desc: 'HTML Compressor and Minifier. Reduces HTML size for faster loading.', tags: ['PHP', 'Performance', 'HTML']},
  {slug: 'weather', title: 'weather', desc: 'Weather API wrapper for PHP. Simple access to OpenWeatherMap.', tags: ['PHP', 'API', 'Weather']},
];

export const projects: Project[] = describe
  .map((p) => ({...p, ...packagist.packages[p.slug]}))
  .sort((a, b) => b.downloads - a.downloads);

export const totalDownloads = projects.reduce((sum, p) => sum + p.downloads, 0);

export function compact(n: number): string {
  if (n < 1e6) return n.toLocaleString('en');
  return `${(n / 1e6).toFixed(n < 1e8 ? 1 : 0)}M`;
}

export const systemInfo = [
  ['Born', '1987'],
  ['Location', 'Voerde, Germany'],
  ['Current role', 'Senior PHP Developer / Software Architect at REMONDIS IT Services GmbH & Co. KG'],
  ['Tech stack', 'PHP (5–8), MySQL, PostgreSQL, Symfony, REST APIs, JavaScript, CSS3, HTML5, Git, Linux, CI/CD'],
];

export const references = [
  {name: 'Über mich (Blog)', host: 'suckup.de', url: 'https://suckup.de/about/'},
  {name: 'XING Profile', host: 'xing.com', url: 'https://www.xing.com/profile/Lars_Moelleken'},
  {name: 'GitHub (@voku)', host: 'github.com', url: 'https://github.com/voku/'},
  {name: 'REMONDIS IT', host: 'linkedin.com', url: 'https://de.linkedin.com/company/remondis-it'},
  {name: 'YouTube Channel', host: 'youtube.com', url: 'https://www.youtube.com/c/LarsMoelleken/videos'},
];

export const domains = [
  {title: 'Software Architecture', items: ['Maintainable system design', 'Modular architectures', 'Deletable code', 'Pragmatic SOLID']},
  {title: 'Legacy Modernization', items: ['Refactoring legacy PHP', 'Introducing static analysis', 'Incremental architecture upgrades']},
  {title: 'System Optimization', items: ['Performance profiling', 'Database query optimization', 'Scalable caching strategies']},
];

/** Same dates as in the CV (voku/Lars_Moelleken_CV). `to: null` means the job is current. */
export const jobs = [
  {
    title: 'Senior PHP Developer / Software Architect',
    company: 'REMONDIS IT Services',
    from: {year: 2023, month: 8},
    to: null,
    details: [
      'PHP 8.x, Symfony, Docker, Kubernetes, CI/CD, GitHub Actions',
      'PHPStan Level 9, PHPUnit, TDD, Rector, php-cs-fixer',
      'REST API Design, MySQL, MariaDB, Redis, Performance Optimization',
      'Legacy Modernization, OOP / SOLID, Code Review, Mentoring',
    ],
    impact: 'Stabilisierung und Weiterentwicklung geschäftskritischer interner Plattformen',
  },
  {
    title: 'Senior Developer',
    company: 'IONOS',
    from: {year: 2023, month: 2},
    to: {year: 2023, month: 8},
    details: [
      'PHP 8.x, Symfony, Laravel, Microservices, Docker, CI/CD',
      'REST APIs, PostgreSQL, Redis, Scalable Architecture',
      'PHPUnit, Static Analysis, Team Lead, Agile/Scrum',
    ],
    impact: 'Ausbau wartbarer Service-Strukturen für skalierbare Hosting-nahe Workflows',
  },
  {
    title: 'PHP Developer',
    company: 'MEERX',
    from: {year: 2017, month: 6},
    to: {year: 2023, month: 2},
    details: ['PHP, Symfony, MySQL, REST API, Git, Composer', 'OOP, Design Patterns, Clean Code, PHPUnit'],
    impact: 'Aufbau solider Backend-Fundamente und API-first-Entwicklung in Kundenprojekten',
  },
];

/** Text between square brackets is blacked out until the file is declassified. */
export const dossier = [
  {title: 'Technical Expertise', desc: 'Mastery of [PHP, backend systems, and modern frameworks] ensures robust, scalable solutions.'},
  {title: 'Open Source Leadership', desc: 'Libraries [used globally], showing initiative, innovation, and [community impact].'},
  {title: 'Enterprise Experience', desc: 'Works at [REMONDIS IT], handling complex IT services for [large-scale operations].'},
  {title: 'Problem-Solving', desc: 'Focus on [clean code, testing, and static analysis] reduces bugs and improves maintainability.'},
  {title: 'Versatility', desc: 'Full-stack skills (backend + frontend) and [DevOps knowledge] make him [adaptable across teams].'},
  {title: 'Collaboration', desc: 'Active in developer communities, sharing knowledge via [GitHub, YouTube, and blogs].'},
];
