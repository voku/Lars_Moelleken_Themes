import {Printer} from 'lucide-react';
import {Section, SectionHead} from '../components/Section';
import {jobs} from '../content';
import type {ThemeId} from '../themes';

export function Resume({theme}: {theme: ThemeId}) {
  const today = new Date().getFullYear() + new Date().getMonth() / 12;

  return (
    <Section id="resume" theme={theme}>
      <div className="card sheet">
        <SectionHead id="resume" title="Professional Experience">
          <p lang="de">20+ Jahre Erfahrung in der Entwicklung geschäftskritischer Systeme. Fokus auf Legacy-Modernisierung, Architektur-Entscheidungen und nachhaltige Codequalität.</p>
        </SectionHead>

        <div className="career" aria-hidden="true">
          {[...jobs].reverse().map((job) => (
            <div key={job.company} style={{flexGrow: (job.to ?? today) - job.from}}>
              <span>{job.from}</span>
              <b>{job.company.split(' ')[0]}</b>
            </div>
          ))}
        </div>

        {jobs.map((job) => (
          <article className="job" key={job.company} lang="de">
            <p className="job-period">{job.period}</p>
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
