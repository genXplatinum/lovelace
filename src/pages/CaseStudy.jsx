import { Link, useParams } from 'react-router-dom';
import { caseStudies, notes } from '../data/edition';
import { caseNarratives } from '../data/case-narratives';
import { ProjectCover } from '../components/Gallery';
import Arrow from '../components/Icon';
import Missing from './Missing';
import { caseEnquiries } from '../data/enquiry';
import { Invitation } from '../components/ProjectGuide';
import ProjectWalkthrough from '../components/ProjectWalkthrough';
import SafeRideDemo from '../components/SafeRideDemo';

function DesktopSpread({ project }) {
  const cohort = project.id === 'digithrive';
  const sizes = cohort ? [['-720',720],['-1000',1000],['',1440]] : [['-compact',540],['-small',1000],['',1800]];
  const src = '/projects/' + project.image;
  return (
    <figure id="project-screens" className={'case-screen screen-' + project.id}>
      <div className="visit-spread">
        {cohort ? (
          <img src="/projects/cover-cohort.webp" alt="A blue Cohort booklet alongside the Digithrive dashboard"
            srcSet="/projects/cover-cohort-compact.webp 420w, /projects/cover-cohort-small.webp 750w, /projects/cover-cohort.webp 1500w"
            sizes="(max-width: 760px) 86vw, 36vw" width="1500" height="1050" loading="lazy" />
        ) : <ProjectCover project={project} />}
        <img src={src + '.webp'} alt={project.imageAlt}
          srcSet={sizes.map(([suffix,w]) => src + suffix + '.webp ' + w + 'w').join(', ')}
          sizes="(max-width: 760px) 86vw, 48vw" width={cohort ? 1440 : 1800} height={cohort ? 980 : 1224} loading="lazy" />
      </div>
      <figcaption>{project.caption}</figcaption>
    </figure>
  );
}

export function CaseStudy() {
  const { id } = useParams();
  const i = caseStudies.findIndex(p => p.id === id);
  if (i < 0) return <Missing />;
  const invitation = caseEnquiries[id];
  const note = notes.find(n => n.project === id);
  const p = { ...caseStudies[i], ...caseNarratives[id] };
  const isPetvet = id === 'petvet';
  const next = caseStudies.slice(i + 1).find(item => !item.study) || caseStudies[0];
  return (
    <article className="studio-detail case-page">
      <div className="content">
        <div className="case-links">
          <Link to="/work/" className="backlink">
            <Arrow direction="left" /> All projects
          </Link>
          {p.live && (
            <a href={p.live} className="link" target="_blank" rel="noreferrer">
              {new URL(p.live).hostname} <Arrow />
            </a>
          )}
        </div>
        {p.videoDemo ? <SafeRideDemo project={p} /> : !p.study ? <ProjectWalkthrough key={id} project={p} /> : <>
          <h1 className="case-name">{p.name}</h1>
          <div className="case-intro">
            <p className="lead">{p.headline}</p>
            <span>{p.discipline} / 2026</span>
          </div>
        </>}
      </div>
      {p.study && <div className={'case-art content art-' + p.id}>
        <ProjectCover project={p} priority detail />
      </div>}
      {!p.videoDemo && <div className="case-brief content">
        <div>
          <h2>{p.study ? 'The question' : isPetvet ? 'The house call' : 'The brief'}</h2>
          <p>{p.brief}</p>
        </div>
        <div>
          <h2>{isPetvet ? 'The painting' : 'The design'}</h2>
          <p>{p.decision}</p>
        </div>
        <aside>
          <h2>Scope</h2>
          {p.facts.map((x) => (
            <span key={x}>{x}</span>
          ))}
          {p.live && (
            <a
              className="text-link"
              href={p.live}
              target="_blank"
              rel="noreferrer"
            >
              Visit website <Arrow />
            </a>
          )}
        </aside>
      </div>}
      {p.palette ? (
        <section className="case-palette content" aria-labelledby="colourways">
          <div className="case-palette-lead">
            <h2 id="colourways">Two colour studies</h2>
          </div>
          <div className="case-swatches">
            {p.palette.map(({ name, use, tone }) => (
              <article key={tone} className={'case-swatch swatch-' + tone}>
                <h3>{name}</h3>
                <p>{use}</p>
              </article>
            ))}
          </div>
        </section>
      ) : p.videoDemo ? null : <DesktopSpread project={p} />}
      {invitation && <div className="content">
        <Invitation id={invitation.service} project={id} question={invitation.question}>{invitation.body}</Invitation>
      </div>}
      {note && (
        <div className="content case-note">
          <span>From the studio notes</span>
          <Link to={'/notes/' + note.id + '/'}>{note.title} <Arrow direction="right" /></Link>
        </div>
      )}
      <div className="case-next content">
        <span>Next project</span>
        <Link to={'/work/' + next.id + '/'}><ProjectCover project={next} thumb />{next.name} <Arrow direction="right" /></Link>
      </div>
    </article>
  );
}
