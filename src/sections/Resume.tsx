import {Printer} from 'lucide-react';
import {Section, SectionHead} from '../components/Section';
import {jobs} from '../content';
import type {ThemeId} from '../themes';

type Month = {year: number; month: number};

const label = ({year, month}: Month) => `${String(month).padStart(2, '0')}/${year}`;
const months = ({year, month}: Month) => year * 12 + month;

export function Resume({theme}: {theme: ThemeId}) {
  const today = {year: new Date().getFullYear(), month: new Date().getMonth() + 1};

  return (
    <Section id="resume" theme={theme}>
      <div className="card sheet">
        <SectionHead id="resume" title="Professional Experience">
          <p lang="de">20+ Jahre Erfahrung in der Entwicklung geschäftskritischer Systeme. Fokus auf Legacy-Modernisierung, Architektur-Entscheidungen und nachhaltige Codequalität.</p>
        </SectionHead>

        <div className="career" aria-hidden="true">
          {[...jobs].reverse().map((job) => (
            <div key={job.company} style={{flexGrow: months(job.to ?? today) - months(job.from)}}>
              <span>{label(job.from)}</span>
              <b>{job.company.split(' ')[0]}</b>
            </div>
          ))}
        </div>

        {jobs.map((job) => (
          <article className="job" key={job.company} lang="de">
            <p className="job-period">{job.to ? `${label(job.from)}–${label(job.to)}` : `seit ${label(job.from)}`}</p>
            <div>
              <h3>{job.title}</h3>
              <p className="job-company">{job.company}</p>
              <ul>
                {job.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              <p className="job-impact">{job.impact}</p>
            </div>
          </article>
        ))}

        <button type="button" className="button print-button" onClick={() => print()}>
          <Printer size={18} aria-hidden="true" /> Print this page
        </button>
      </div>
    </Section>
  );
}
