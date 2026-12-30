import { Link, useParams } from 'react-router-dom';
import { caseStudies, notes } from '../data/edition';
import { caseNarratives } from '../data/case-narratives';
import { RichImage } from '../components/ProjectArtwork';
import { ProjectCover } from '../components/Gallery';
import Arrow from '../components/Icon';
import Missing from './Missing';
import { caseEnquiries } from '../data/enquiry';
import { Invitation } from '../components/ProjectGuide';

export function CaseStudy() {
  const { id } = useParams();
  const i = caseStudies.findIndex(p => p.id === id);
  if (i < 0) return <Missing />;
  const invitation = caseEnquiries[id];
  const note = notes.find(n => n.project === id);
  const p = { ...caseStudies[i], ...caseNarratives[id] };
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
        <h1 className="case-name">{p.name}</h1>
        <div className="case-intro">
          <p className="lead">{p.headline}</p>
          <span>{p.discipline} / 2026</span>
        </div>
      </div>
      <div className={'case-art content art-' + p.id}>
        <ProjectCover project={p} priority detail />
      </div>
      <div className="case-brief content">
        <div>
          <h2>{p.study ? 'The question' : 'The brief'}</h2>
          <p>{p.brief}</p>
        </div>
        <div>
          <h2>The design</h2>
          <p>{p.decision}</p>
          {p.detail?.map(text => <p className="case-detail-text" key={text}>{text}</p>)}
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
      ) : (
        <figure className={'case-screen screen-' + p.id}>
          {p.mobile ? (
            <div className="screens">
              <img src={'/projects/' + p.image + '.webp'}
                srcSet={[['-compact',540],['-small',1000],['',1800]].map(([suffix,w]) => '/projects/' + p.image + suffix + '.webp ' + w + 'w').join(',')}
                sizes="(max-width: 680px) 92vw, 62vw" width="1800" height="1224" loading="lazy" alt={p.imageAlt} />
              <img src={'/projects/' + p.mobile + '.webp'}
                srcSet={'/projects/' + p.mobile + '-small.webp 420w, /projects/' + p.mobile + '.webp 659w'}
                sizes="(max-width: 680px) 55vw, 19vw" width="659" height="1392" loading="lazy" alt={p.name + ' on a phone'} />
            </div>
          ) : <RichImage file={p.image + '.webp'} alt={p.imageAlt} />}
          <figcaption>{p.caption}</figcaption>
        </figure>
      )}
      {invitation && <div className="content">
        <Invitation id={invitation[0]} question={invitation[1]}>{invitation[2]}</Invitation>
      </div>}
      {note && (
        <div className="content case-note">
          <span>From the studio notes</span>
          <Link to={'/notes/' + note.id + '/'}>{note.title} <Arrow direction="right" /></Link>
        </div>
      )}
      <div className="case-next content">
        <span>Next project</span>
        <Link to={'/work/' + next.id + '/'}>{next.name} <Arrow direction="right" /></Link>
      </div>
    </article>
  );
}
