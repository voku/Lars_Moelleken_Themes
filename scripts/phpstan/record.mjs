// Records what PHPStan reports for Invoice.php at every level: node scripts/phpstan/record.mjs <path-to-phpstan>
import {spawnSync} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const phpstan = process.argv[2];
if (!phpstan) throw new Error('Pass the path to a phpstan binary, for example vendor/bin/phpstan');

const file = fileURLToPath(new URL('./Invoice.php', import.meta.url));
const run = (...args) => spawnSync(phpstan, args, {encoding: 'utf8'}).stdout;

const errors = [];
for (let level = 0; level <= 10; level++) {
  const report = JSON.parse(run('analyse', '--no-progress', '--error-format=json', '-l', String(level), file));
  // Finding mistakes is the point here, but a failed analysis must not replace the recording.
  if (report.errors.length > 0) throw new Error(`PHPStan failed at level ${level}: ${report.errors.join(' ')}`);
  for (const {line, message} of Object.values(report.files).flatMap((f) => f.messages)) {
    if (!errors.some((e) => e.line === line && e.message === message)) errors.push({level, line, message});
  }
}

const version = run('--version').match(/\d+\.\d+\.\d+/)[0];
await writeFile(new URL('../../src/data/phpstan.json', import.meta.url), `${JSON.stringify({version, errors}, null, 2)}\n`);
console.log(`Recorded ${errors.length} errors with PHPStan ${version}`);
