import {useEffect, useRef, useState, type KeyboardEvent, type ReactNode} from 'react';
import {TerminalSquare} from 'lucide-react';
import {compact, projects, references, systemInfo, totalDownloads} from '../content';
import {goTo} from '../lib/useWhereabouts';
import {isThemeId, sections, themeIds, tourMap, uniformMap, type ThemeMap} from '../themes';

type Entry = {id: number; command?: string; output: ReactNode};

const differentiator = (
  <>
    <h3>Developer Infrastructure (DX)</h3>
    <ol>
      <li>Static analysis pipelines</li>
      <li>Coding standards</li>
      <li>Tooling &amp; CI integration</li>
    </ol>
    <h3>The Unique Edge</h3>
    <pre>{`  enterprise experience
+ open source maintainer
+ architecture thinking
+ AI workflow experimentation`}</pre>
    <p className="shell-comment">
      /* Most "architects" in companies are just senior developers who attend more meetings. Lars, on the other hand, seems to spend the time
      fixing ecosystems, writing libraries, analyzing systems, and documenting ideas. */
    </p>
  </>
);

const help: [usage: string, meaning: string][] = [
  ['whoami', 'who you are talking to'],
  ['ls', 'list the sections of this page'],
  ['cd <section>', 'go to a section'],
  ['world <theme|tour>', 'put the whole page into one world'],
  ['stats', 'downloads per package'],
  ['open <name>', 'open a package or a profile'],
  ['./differentiator.sh', 'run it again'],
  ['clear', 'empty the screen'],
];

const table = (rows: string[][]) => {
  const width = Math.max(...rows.map(([first]) => first.length));
  return <pre>{rows.map(([first, ...rest]) => `${first.padEnd(width + 2)}${rest.join('  ')}`).join('\n')}</pre>;
};

const links: Record<string, string> = Object.fromEntries([
  ...projects.map((p) => [p.slug, p.repository]),
  ...references.map((r) => [r.host.split('.')[0], r.url]),
]);

const completions = [
  'whoami', 'ls', 'stats', 'clear', 'help', './differentiator.sh',
  ...sections.map((s) => `cd ${s.id}`),
  ...['tour', ...themeIds].map((id) => `world ${id}`),
  ...Object.keys(links).map((name) => `open ${name}`),
];

export function Shell({onTravel}: {onTravel: (map: ThemeMap) => void}) {
  const [entries, setEntries] = useState<Entry[]>([{id: 0, command: './differentiator.sh', output: differentiator}]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (entries.length > 1) screen.current!.scrollTop = screen.current!.scrollHeight;
  }, [entries]);

  const run = (command: string): ReactNode => {
    const [name, ...args] = command.split(/\s+/);
    const arg = args.join(' ').toLowerCase();
    switch (name) {
      case 'help':
        return table(help);
      case 'whoami':
        return table(systemInfo);
      case 'ls':
        return table(sections.map((s) => [s.id, s.name]));
      case 'cd': {
        const target = sections.find((s) => s.id === arg.replace(/^\W+/, '') || s.name.toLowerCase() === arg);
        if (!target) return `cd: ${arg || '~'}: no such section. Try "ls".`;
        goTo(target.id);
        return null;
      }
      case 'world':
        if (arg !== 'tour' && !isThemeId(arg)) return `Worlds: tour, ${themeIds.join(', ')}`;
        onTravel(arg === 'tour' ? tourMap : uniformMap(arg));
        return arg === 'tour' ? 'Every section is back in its own world.' : `Welcome to ${arg}. "world tour" brings the others back.`;
      case 'stats':
        return table([...projects.map((p) => [p.slug, compact(p.downloads).padStart(6)]), ['total', compact(totalDownloads).padStart(6)]]);
      case 'open':
        if (!links[arg]) return `open: pick one of ${Object.keys(links).join(', ')}`;
        window.open(links[arg], '_blank', 'noreferrer');
        return `Opening ${links[arg]}`;
      case './differentiator.sh':
        return differentiator;
      case 'sudo':
        return 'You are already root. With great power comes phpstan level 10.';
      case 'rm':
        return 'Deletable code is a feature here, but not like that.';
      case 'exit':
      case 'logout':
        return 'There is no exit. There is "world tour".';
      default:
        return `${name}: command not found. Try "help".`;
    }
  };

  const submit = () => {
    const command = value.trim();
    setValue('');
    if (!command) return;
    const next = [...history, command];
    setHistory(next);
    setCursor(next.length);
    if (command === 'clear') return setEntries([]);
    const output = run(command);
    setEntries((prev) => [...prev, {id: (prev.at(-1)?.id ?? 0) + 1, command, output}]);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      const next = Math.min(history.length, Math.max(0, cursor + (event.key === 'ArrowUp' ? -1 : 1)));
      setCursor(next);
      setValue(history[next] ?? '');
    }
    // Tab completes a started word and otherwise moves on, so the keyboard never gets stuck here.
    if (event.key === 'Tab' && !event.shiftKey && value) {
      const match = completions.find((c) => c.startsWith(value) && c !== value);
      if (match) {
        event.preventDefault();
        setValue(match);
      }
    }
  };

  return (
    <div className="card shell" onClick={() => getSelection()?.isCollapsed && input.current?.focus({preventScroll: true})}>
      <p className="shell-title">
        <TerminalSquare size={18} aria-hidden="true" /> root@voku:~#
      </p>
      <div className="shell-screen" ref={screen} role="log" aria-label="Terminal output" tabIndex={0}>
        {entries.map(({id, command, output}) => (
          <div key={id}>
            <p className="shell-command"><span aria-hidden="true">~# </span>{command}</p>
            <div className="shell-output">{output}</div>
          </div>
        ))}
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <label htmlFor="shell-input">~#</label>
        <input
          ref={input}
          id="shell-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="help"
          aria-label="Type a command, for example help"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
}
