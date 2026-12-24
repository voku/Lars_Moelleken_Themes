import {useState} from 'react';
import {Check, Copy, Download, Star} from 'lucide-react';
import {Github} from '../BrandIcons';
import {Herd} from '../components/Herd';
import {Section, SectionHead} from '../components/Section';
import {compact, projects, statsDate, totalDownloads, type Project} from '../content';
import type {ThemeId} from '../themes';

function ProjectCard({project, picked}: {project: Project; picked: boolean}) {
  const [copied, setCopied] = useState(false);
  const command = `composer require voku/${project.slug}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard access was refused; the command is still there to select.
    }
  };

  return (
    <article className="card project" id={`project-${project.slug}`} data-picked={picked || undefined}>
      <h3>
        <a href={project.repository} target="_blank" rel="noreferrer">
          {project.title}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </h3>
      <p className="project-stats">
        <span><Download size={15} aria-hidden="true" /> {compact(project.downloads)}<span className="sr-only"> downloads</span></span>
        <span><Star size={15} aria-hidden="true" /> {project.stars}<span className="sr-only"> stars</span></span>
      </p>
      <p>{project.desc}</p>
      <ul className="tags">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div className="command">
        <code>{command}</code>
        <button type="button" onClick={copy} aria-label={copied ? 'Copied' : `Copy ${command}`}>
          {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        </button>
      </div>
    </article>
  );
}

export function OpenSource({theme}: {theme: ThemeId}) {
  const [picked, setPicked] = useState<string>();

  const pick = (slug: string) => {
    setPicked(slug);
    document.getElementById(`project-${slug}`)?.scrollIntoView({block: 'center'});
  };

  return (
    <Section id="opensource" theme={theme}>
      <SectionHead id="opensource" title="Open Source Infrastructure">
        <p>Building and maintaining ecosystem improvements used by thousands of developers.</p>
        <p>
          <strong>{Math.round(totalDownloads / 1e6)} million downloads</strong> so far. Laravel alone pulls in{' '}
          <a href="https://packagist.org/packages/laravel/framework" target="_blank" rel="noreferrer">portable-ascii</a> with every install.
        </p>
      </SectionHead>

      <Herd onPick={pick} />

      <div className="projects">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} picked={picked === project.slug} />
        ))}
      </div>

      <div className="projects-foot">
        <a className="button" href="https://github.com/voku" target="_blank" rel="noreferrer">
          <Github size={20} aria-hidden="true" /> View GitHub Profile
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <p>
          Packagist numbers from <time dateTime={statsDate}>{new Date(`${statsDate}T12:00:00`).toLocaleDateString('en', {dateStyle: 'long'})}</time>
        </p>
      </div>
    </Section>
  );
}
