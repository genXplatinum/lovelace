import { Link, useParams } from 'react-router-dom';
import { caseStudies } from '../data/edition';
import { ProjectArtwork, RichImage } from '../components/ProjectArtwork';
import Missing from './Missing';
import WorkGrid from '../components/WorkGrid';
export default function Work() {
  return (
    <section className="page content">
      <h1 className="display">Our work.</h1>
      <div className="work-preface">
        <p>Selected projects in web design, identity and digital products.</p>
        <span>2026</span>
      </div>
      <WorkGrid heading="h2" />
    </section>
  );
}
export function CaseStudy() {
  const { id } = useParams();
  const i = caseStudies.findIndex((p) => p.id === id);
  if (i < 0) return <Missing />;
  const p = caseStudies[i],
    next = caseStudies[(i + 1) % caseStudies.length];
  return (
    <article className="page case-page">
      <div className="content">
        <Link to="/work" className="backlink">
          All projects
        </Link>
        <h1 className="case-name">{p.name}</h1>
        <div className="case-intro">
          <p>{p.headline}</p>
          <span>{p.discipline} / 2026</span>
        </div>
      </div>
      <div className="case-art">
        <ProjectArtwork
          kind={'cover-' + p.hero}
          sizes="100vw"
          alt={p.imageAlt || p.name + ' project cover'}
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
              Visit website
            </a>
          )}
        </aside>
      </div>
        {p.palette ? (
          <section className="case-palette content" aria-labelledby="colourways">
            <div className="case-palette-lead">
              <span>KERBOLT / APPLICATIONS</span>
              <h2 id="colourways">Two colours. One signature.</h2>
            </div>
            <div className="case-swatches">
              {p.palette.map(({ name, use, tone }, index) => (
                <article key={tone} className={'case-swatch swatch-' + tone}>
                  <span>0{index + 1} / KERBOLT</span>
                  <h3>{name}</h3>
                  <p>{use}</p>
                </article>
              ))}
            </div>
          </section>
        ) : (
          <figure className={'case-screen screen-' + p.id}>
            <RichImage file={p.image} alt={p.imageAlt} />
            <figcaption>{p.caption}</figcaption>
          </figure>
        )}
      <div className="case-next content">
        <span>Next project</span>
        <Link to={'/work/' + next.id}>{next.name}</Link>
      </div>
    </article>
  );
}
