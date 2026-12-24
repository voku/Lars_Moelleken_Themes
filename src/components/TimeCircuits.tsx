import {useEffect, useRef, useState} from 'react';
import {animate} from 'motion/react';
import {jobs} from '../content';
import {prefersReducedMotion} from '../lib/useWorlds';

type Moment = {month: string; day: string; year: string; hour: string; minute: string};
type Stop = {key: string; year: number | null; headline: string; note: string};

const stops: Stop[] = [
  {key: '1987', year: 1987, headline: 'Born', note: 'No PHP yet. That takes until 1995.'},
  ...[...jobs].reverse().map((job) => ({
    key: String(job.from),
    year: job.from,
    headline: `${job.title} at ${job.company}`,
    note: job.details[0],
  })),
  {key: 'Now', year: null, headline: 'Software Systems Architect', note: 'Legacy modernization, developer tooling, and maintainable engineering systems.'},
];
const present = stops.length - 1;

const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const two = (n: number) => String(n).padStart(2, '0');

/** Only the years are on record, so the rest of the display stays dark for past stops. */
function momentOf(stop: Stop, now: Date): Moment {
  if (stop.year) return {month: '---', day: '--', year: String(stop.year), hour: '--', minute: '--'};
  return {month: months[now.getMonth()], day: two(now.getDate()), year: String(now.getFullYear()), hour: two(now.getHours()), minute: two(now.getMinutes())};
}

const speak = (stop: Stop) => (stop.year ? String(stop.year) : 'now');

function Led({value, label}: {value: string; label: string}) {
  return (
    <span className="led">
      <small>{label}</small>
      <span className="led-digits">
        <i>{'~'.repeat(value.length)}</i>
        <b>{value}</b>
      </span>
    </span>
  );
}

function Row({tone, label, stop, now}: {tone: string; label: string; stop: Stop; now: Date}) {
  const m = momentOf(stop, now);
  return (
    <div className={`circuit circuit-${tone}`}>
      <p className="sr-only">{`${label}: ${speak(stop)}`}</p>
      <div className="circuit-leds" aria-hidden="true">
        <Led label="Month" value={m.month} />
        <Led label="Day" value={m.day} />
        <Led label="Year" value={m.year} />
        <Led label="Hour" value={m.hour} />
        <Led label="Min" value={m.minute} />
      </div>
      <p className="circuit-label" aria-hidden="true">{label}</p>
    </div>
  );
}

export function TimeCircuits() {
  const [now, setNow] = useState(() => new Date());
  const [trip, setTrip] = useState({destination: 1, current: present, departed: present - 1});
  const [speed, setSpeed] = useState(0);
  const [jumps, setJumps] = useState(0);
  const run = useRef<ReturnType<typeof animate>>(undefined);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 5000);
    return () => {
      clearInterval(timer);
      run.current?.stop();
    };
  }, []);

  const moving = speed > 0;
  const arrived = trip.destination === trip.current;

  const arrive = () => {
    setSpeed(0);
    setJumps((n) => n + 1);
    setTrip((t) => ({...t, current: t.destination, departed: t.current}));
  };

  const engage = () => {
    if (moving || arrived) return;
    if (prefersReducedMotion()) return arrive();
    run.current = animate(1, 88, {duration: 1.5, ease: [0.5, 0, 0.9, 0.6], onUpdate: (v) => setSpeed(Math.round(v)), onComplete: arrive});
  };

  const here = stops[trip.current];

  return (
    <div className="circuits" data-moving={moving || undefined}>
      {jumps > 0 && <div key={jumps} className="time-flash" aria-hidden="true" />}
      <Row tone="destination" label="Destination time" stop={stops[trip.destination]} now={now} />
      <Row tone="present" label="Present time" stop={here} now={now} />
      <Row tone="departed" label="Last time departed" stop={stops[trip.departed]} now={now} />

      <div className="circuit-keys">
        <div role="group" aria-label="Destination year">
          {stops.map((stop, i) => (
            <button key={stop.key} type="button" aria-pressed={trip.destination === i} disabled={moving} onClick={() => setTrip({...trip, destination: i})}>
              {stop.key}
            </button>
          ))}
        </div>
        <button type="button" className="engage" onClick={engage} aria-disabled={moving || arrived}>
          {moving ? `${speed} mph` : arrived ? 'You are here' : 'Hit 88 mph'}
        </button>
      </div>

      <p className="circuit-note" aria-live="polite">
        <strong>{here.year ? `${here.year}: ${here.headline}` : here.headline}</strong> {here.note}
      </p>
    </div>
  );
}
