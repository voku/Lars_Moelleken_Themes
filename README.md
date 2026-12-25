# Lars Moelleken Themes

Portfolio of Lars Moelleken as a tour through eight worlds. Every section lives in the world that fits its topic, and each one has something to play with.

![The headline Software Systems Architect, cut into eight slices, each in its own world](public/social-preview.png)

## The worlds

| Section | World | Try this |
| --- | --- | --- |
| Identity | All eight | Hover the slices of the headline, or pick one to put the whole page into its world. The letters keep their shape, only the material changes |
| About | Retro | Read the DOS panels |
| Architecture | Architect | Drag the slider to take a monolith apart |
| Open Source | PHP | Compare the elephants, drawn to scale by real Packagist downloads |
| Experience | Resume | Print it: only the résumé ends up on paper |
| Why Me | Intel | Declassify the file |
| Cybernetics | Cyberpunk | Raise the PHPStan level and watch the findings pile up |
| Engineering | Linux | Type `help` in the shell |

The rail on the right does the same from anywhere on the page, and its last button mixes your own world per section. A locked world is part of the address, for example `?world=linux`, so it can be shared. The browser remembers the last choice.

All animation respects `prefers-reduced-motion`, and all fonts are bundled, so the page contacts no third party.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Motion
- Lucide React

## Local Development

### Prerequisites

- Node.js 20+
- npm

### Setup

```bash
npm ci
```

### Start the dev server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

## Available Scripts

```bash
npm run dev
npm run lint
npm run build
npm run preview
npm run stats
```

- `npm run lint`: TypeScript type-checking
- `npm run build`: production build to `dist/`
- `npm run preview`: preview the production build locally
- `npm run stats`: refresh the download numbers in `src/data/packagist.json` from Packagist

The PHPStan findings are recorded output, not made up. After changing `scripts/phpstan/Invoice.php`, record them again with `node scripts/phpstan/record.mjs path/to/phpstan`.

## Adding a world

1. Register it in `src/themes.ts`.
2. Give it a block of tokens in `src/styles/worlds.css`. Sections and widgets only use those tokens, so any section works in any world.
3. Draw its backdrop in `src/scenes/` and list it in `Scene.tsx`. An entry in `seams.ts` shapes the edge with which it cuts into the world above.
4. Give it a cover for the hero in `src/components/Prism.tsx`, and say what its letters are made of in `src/styles/prism.css`.

## Deployment

GitHub Pages deployment is automated through GitHub Actions.

- Push to `main` to trigger a production build and Pages deployment
- The workflow publishes the Vite output from `dist/`
- The Vite base path is configured for the repository Pages URL and can be overridden with `VITE_BASE_PATH` if needed

## Project Structure

```text
.
├── index.html          # App shell, SEO metadata, Open Graph tags
├── public/             # Static assets such as favicon and social preview image
├── scripts/            # Refresh the Packagist numbers and the PHPStan findings
├── src/
│   ├── App.tsx         # Puts sections, scenes, navigation and world dock together
│   ├── themes.ts       # The worlds, the sections, and which belongs to which
│   ├── content.ts      # All copy: projects, jobs, links
│   ├── data/           # Recorded numbers and findings
│   ├── sections/       # One file per section
│   ├── components/     # Interactive pieces and page controls
│   ├── scenes/         # Backdrop of each world and the seams between them
│   ├── lib/            # World state and scroll position
│   └── styles/         # Tokens per world, layout, scenes, widgets
├── vite.config.ts      # Vite config and GitHub Pages base path handling
└── .github/workflows/  # Automated deployment workflow
```

## Key Files Detector Helper Prompt

Use this prompt when you want an agent to quickly identify the most relevant files for a change:

```text
Scan this repository and list the key files for the task. Group them by:
1. entry points
2. UI components
3. styling
4. build and deployment configuration
5. documentation
6. tests or validation

For each file, explain why it matters and call out any related environment variables, scripts, or workflows that could affect the change.
```

## Production Build Verification

Validate the application before shipping:

```bash
npm run lint
npm run build
```
