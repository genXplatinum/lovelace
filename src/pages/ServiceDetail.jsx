import { Link, useParams } from 'react-router-dom';
import Arrow from '../components/Icon';
import ServicePrint from '../components/ServicePrint';
import { services } from '../data/site';
import { serviceDetails } from '../data/service-details.js';
import Missing from './Missing';
import { commissions, enquiryFor } from '../data/enquiry';
import './ServiceDetail.css';

export default function ServiceDetail() {
  const { id } = useParams();
  const service = serviceDetails.find(item => item.id === id);
  if (!service) return <Missing />;
  const project = commissions[id];
  const index = services.findIndex(item => item.page === '/services/'+id+'/');
  const entry = services[index];
  const next = services[(index + 1) % services.length];
  return <article className="studio-detail content service-detail" key={id}>
    <Link className="backlink" to={'/services/#'+entry.id}><Arrow direction="left" /> All services</Link>
    <header className="service-detail__head">
      <div>
        <h1>{service.heading}</h1>
        <p>{service.intro}</p>
        <Link className="btn" to={enquiryFor(id)} reloadDocument>{project.cta} <Arrow direction="right" /></Link>
      </div>
      <ServicePrint id={entry.id} priority />
    </header>
    <section className="service-chapter">
      <div>
        <h2>What’s involved</h2>
        <p>{service.context || entry.scope}</p>
      </div>
      <div className="disclosures">
        {service.sections.map(({heading, paragraphs},i) => <details key={heading} open={i===0} name="scope">
          <summary className="scope-title">{heading}</summary>
          {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {i===service.sections.length-1 && service.example && <Link className="link" to={service.example.href}>{service.example.label} <Arrow direction="right" /></Link>}
        </details>)}
      </div>
    </section>
    <section className="estimate">
      <div>
        <h2>What affects the estimate?</h2>
        <p>{project.cost}</p>
        <Link className="link" to={enquiryFor(id)} reloadDocument>Ask for an estimate <Arrow direction="right" /></Link>
      </div>
      <div className="estimate__note">
        <span className="small">Example enquiry</span>
        <blockquote>“{project.example}”</blockquote>
      </div>
    </section>
    <section className="service-chapter">
      <div><h2>Questions before we start</h2><p>{project.prompt}</p></div>
      <div className="disclosures">
        {service.faqs.map(([question, answer]) => <details key={question}>
          <summary>{question}</summary><p>{answer}</p>
        </details>)}
      </div>
    </section>
    <div className="services__more">
      <Link className="link" to="/services/"><Arrow direction="left" /> All services</Link>
      <Link className="link" to={next.page}>{next.title} <Arrow direction="right" /></Link>
    </div>
  </article>;
}
