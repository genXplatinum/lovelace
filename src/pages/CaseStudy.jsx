import { Link, useParams } from 'react-router-dom';
import { caseStudies, notes } from '../data/edition';
import { ProjectArtwork, RichImage } from '../components/ProjectArtwork';
import Arrow from '../components/Icon';
import Missing from './Missing';

export function CaseStudy() {
  const { id } = useParams();
  const i = caseStudies.findIndex((p) => p.id === id);
  if (i < 0) return <Missing />;
  const note = notes.find(n => n.project === id);
  const p = caseStudies[i],
    next = caseStudies[(i + 1) % caseStudies.length];
  return (
    <article className="studio-detail case-page">
      <div className="content">
        <Link to="/work" className="backlink">
          <Arrow direction="left" /> All projects
        </Link>
        <h1 className="case-name">{p.name}</h1>
        <div className="case-intro">
          <p className="lead">{p.headline}</p>
          <span>{p.discipline} / 2026</span>
        </div>
      </div>
      <div className="case-art">
        <ProjectArtwork
          kind={'cover-' + p.hero}
          sizes="100vw"
          alt={p.coverAlt || p.imageAlt || p.name + ' project cover'}
          priority critical
        />
      </div>
      <div className="case-brief content">
        <div>
          <h2>The brief</h2>
          <p>{p.brief}</p>
        </div>
        <div>
          <h2>The design</h2>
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
      </div>
      {p.palette ? (
        <section className="case-palette content" aria-labelledby="colourways">
          <div className="case-palette-lead">
            <h2 id="colourways">The two print runs</h2>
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
      ) : (
        <figure className={'case-screen screen-' + p.id}>
          <RichImage file={p.image + '.webp'} alt={p.imageAlt} />
          <figcaption>{p.caption}</figcaption>
        </figure>
      )}
      {note && (
        <div className="content case-note">
          <span>From the studio notes</span>
          <Link to={'/notes/' + note.id}>{note.title} <Arrow direction="right" /></Link>
        </div>
      )}
      <div className="case-next content">
        <span>Next project</span>
        <Link to={'/work/' + next.id}>{next.name} <Arrow direction="right" /></Link>
      </div>
    </article>
  );
}
