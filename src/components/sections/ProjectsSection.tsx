import type { CSSProperties } from 'react';
import { PROJECTS } from '../../data/portfolio';
import { useScrollProgress, useSeen } from '../../hooks/useMotion';
import type { ProjectItem } from '../../types/portfolio';
import { InkText } from '../ui/InkText';

/** Full-width spread: wide artwork, with the write-up in two columns below. */
function WideProject({ project }: { project: ProjectItem }) {
  const ref = useSeen<HTMLElement>();

  return (
    <article ref={ref} className="curtain md:col-span-12">
      <ProjectArt project={project} className="aspect-[16/9] md:aspect-[2/1]" />
      <div className="mt-4 grid gap-x-8 gap-y-2 md:mt-6 md:gap-y-4 md:grid-cols-12">
        <ProjectTitle project={project} className="md:col-span-6" />
        <ProjectText project={project} className="md:col-span-6 lg:pt-2" />
      </div>
    </article>
  );
}

function PairedProject({
  project,
  className,
}: {
  project: ProjectItem;
  className: string;
}) {
  const ref = useSeen<HTMLElement>();

  return (
    <article ref={ref} className={`curtain ${className}`}>
      <ProjectArt
        project={project}
        className="aspect-[16/9] md:aspect-auto md:h-[clamp(17rem,34vw,31rem)]"
      />
      <ProjectTitle project={project} className="mt-4 md:mt-6" />
      <ProjectText project={project} className="mt-2 md:mt-4" />
    </article>
  );
}

function ProjectArt({
  project,
  className,
}: {
  project: ProjectItem;
  className: string;
}) {
  const ref = useScrollProgress<HTMLDivElement>();

  return (
    <div ref={ref} className={`frame w-full ${className}`}>
      <img
        src={project.image}
        alt={project.alt}
        loading="lazy"
        decoding="async"
        className="size-full object-cover"
      />
    </div>
  );
}

function ProjectTitle({
  project,
  className,
}: {
  project: ProjectItem;
  className: string;
}) {
  return (
    <div className={`caption ${className}`}>
      <h3 className="text-[clamp(1.75rem,4vw,3.5rem)]">{project.title}</h3>
      <p className="text-coral md:mt-1 md:text-lg">{project.subtitle}</p>
    </div>
  );
}

function ProjectText({
  project,
  className,
}: {
  project: ProjectItem;
  className: string;
}) {
  return (
    <div
      style={{ '--i': 1 } as CSSProperties}
      className={`caption max-w-[38rem] ${className}`}
    >
      <p>{project.description}</p>
      {project.note && <p className="mt-2 md:mt-3">{project.note}</p>}
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-5 md:mt-5 md:gap-y-1 text-base">
        <dt className="text-mist/70">Status</dt>
        <dd>{project.status}</dd>
        {project.technologies && (
          <>
            <dt className="text-mist/70">Stack</dt>
            <dd>{project.technologies.join(', ')}</dd>
          </>
        )}
      </dl>
    </div>
  );
}

export function ProjectsSection() {
  const [vox, illora, pixwall, creators] = PROJECTS;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="section bg-aubergine text-mist"
    >
      <div className="wrap">
        <h2 id="work-heading" className="section-title">
          <InkText text="Selected work" />
        </h2>
        <div className="mt-6 grid gap-x-8 gap-y-11 md:mt-16 md:grid-cols-12 md:gap-y-28">
          <WideProject project={vox} />
          <PairedProject project={illora} className="md:col-span-7" />
          <PairedProject project={pixwall} className="md:col-span-5" />
          <WideProject project={creators} />
        </div>
      </div>
    </section>
  );
}
