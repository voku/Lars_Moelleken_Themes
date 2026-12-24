import {Fragment, useId, useState} from 'react';
import source from '../../scripts/phpstan/Invoice.php?raw';
import report from '../data/phpstan.json';

const rules = [
  'Basic checks, unknown classes and methods',
  'Variables that might not be defined',
  'Unknown methods on every expression',
  'Return types',
  'Dead code and conditions that never change',
  'Argument types',
  'Missing type hints',
  'Partially wrong union types',
  'Calls on something that can be null',
  'Strict about mixed',
  'Strict about mixed, even when nobody wrote it down',
];

// The recorded file also declares two small helper classes below this one.
const lines = source.split('\n').slice(2, source.split('\n').findIndex((line) => line === '}') + 1);
const firstLine = 3;

const syntax = /(\$\w+)|('[^']*')|\b(final|class|public|function|new|if|return|instanceof|null)\b|\b(string|int|void|mixed|Customer|Mail|Invoice)\b|\b(\d+)\b/g;
const kinds = ['variable', 'string', 'keyword', 'type', 'number'];

function highlight(line: string) {
  const parts = [];
  let end = 0;
  for (const match of line.matchAll(syntax)) {
    parts.push(line.slice(end, match.index));
    parts.push(<span className={`php-${kinds[match.slice(1).findIndex(Boolean)]}`}>{match[0]}</span>);
    end = match.index + match[0].length;
  }
  parts.push(line.slice(end));
  return parts.map((part, i) => <Fragment key={i}>{part}</Fragment>);
}

export function StaticAnalysis() {
  const [level, setLevel] = useState(9);
  const id = useId();
  const errors = report.errors.filter((e) => e.level <= level);
  const flagged = (line: number) => errors.filter((e) => e.line === line);

  return (
    <div className="card analysis">
      <div className="analysis-head">
        <h3>Static Analysis ICE</h3>
        <p>Deploying automated scripts to build impenetrable code quality defenses. Raise the level and see what PHPStan finds.</p>
        <div className="slider">
          <label htmlFor={id}>
            <span>Level {level}</span>
            <span>{errors.length} {errors.length === 1 ? 'error' : 'errors'}</span>
          </label>
          <input id={id} type="range" min="0" max="10" value={level} aria-valuetext={`Level ${level}: ${rules[level]}`} onChange={(event) => setLevel(Number(event.target.value))} />
          <p>{rules[level]}</p>
        </div>
      </div>

      <div className="analysis-body">
        <pre className="code" tabIndex={0} aria-label="Invoice.php">
          {lines.map((line, i) => {
            const found = flagged(i + firstLine);
            const fresh = found.some((e) => e.level === level);
            return (
              <span className="code-line" key={i} data-flag={fresh ? 'new' : found.length ? 'old' : undefined}>
                <i>{i + firstLine}</i>
                {highlight(line)}
                {'\n'}
              </span>
            );
          })}
        </pre>
        <ol className="findings" tabIndex={0} aria-label="What PHPStan reports">
          {[...errors].reverse().map((e) => (
            <li key={e.line + e.message} data-new={e.level === level || undefined}>
              <b>Line {e.line}</b> {e.message}
            </li>
          ))}
        </ol>
      </div>
      <p className="analysis-note">Real output of PHPStan {report.version} for this class.</p>
    </div>
  );
}
