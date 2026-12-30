import { Link, useParams } from 'react-router-dom';
import Arrow from '../components/Icon';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { serviceDetails } from '../data/service-details.js';
import Missing from './Missing';
import './ServiceDetail.css';

export default function ServiceDetail() {
  const { id } = useParams();
  const service = serviceDetails.find(item => item.id === id);
  if (!service) return <Missing />;
  return <article className="studio-detail content service-detail">
    <Link className="backlink" to="/services/"><Arrow direction="left" /> All services</Link>
    <div className="page-head service-detail__head">
      <h1>{service.heading}</h1><p>{service.intro}</p>
    </div>
    <div className="service-detail__opening">
      <div>
        <p className="lead">{service.lead}</p>
        <p>{service.context}</p>
        <Link className="btn" to={service.edition ? '/contact/?service='+service.id : '/contact/'}>Discuss your project <Arrow direction="right" /></Link>
      </div>
      {service.edition && <a className="service-detail__example" href={'/editions/'+service.edition.slug+'/'}>
        <img src={'/editions/'+service.edition.slug+'/share.jpg'} alt={service.edition.alt} width="1200" height="630" />
        <span className="small">Fictional project · {service.edition.cta} <Arrow direction="right" /></span>
      </a>}
      {service.example && <Link className="service-detail__example" to={service.example.href}>
        <ProjectArtwork kind={service.example.art} alt={service.example.alt} priority sizes="(max-width: 760px) 90vw, min(36vw,640px)" />
        <span className="small">{service.example.label} <Arrow direction="right" /></span>
      </Link>}
    </div>
    <div className="service-copy">
      {service.sections.map(({heading, paragraphs}) => <section key={heading}><h2>{heading}</h2>
        {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </section>)}
      <section><h2>Questions before we start</h2>
        <div className="disclosures">
          {service.faqs.map(([question, answer]) => <details key={question}>
            <summary>{question}</summary><p>{answer}</p>
          </details>)}
        </div>
      </section>
    </div>
    <div className="chapter-end"><span>Bring us the brief, or just a question.</span>
      <Link to="/contact/">Start a project <Arrow direction="right" /></Link>
    </div>
    <section className="related-services"><h2>Other services</h2><div>
      {serviceDetails.filter(item => item.id !== id).map(item => <Link key={item.id} className="link" to={'/services/' + item.id + '/'}>{item.name} <Arrow direction="right" /></Link>)}
    </div></section>
  </article>;
}
