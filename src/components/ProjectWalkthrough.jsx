import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { caseEnquiries, commissions, enquiryFor } from '../data/enquiry';
import Arrow from './Icon';
import { walkthroughs } from '../data/walkthroughs';
import './ProjectWalkthrough.css';

export default function ProjectWalkthrough({ project }) {
  const { id, name, discipline, context, headline, hero } = project;
  const { views, detail } = walkthroughs[id];
  const [index, setIndex] = useState(0);
  const zoom = useRef(null);
  const view = views[index];
  const file = '/projects/' + hero + '-' + view.key;
  const { service, cta } = caseEnquiries[id];
  const step = delta => setIndex(i => (i + delta + views.length) % views.length);
  const number = '0' + (index + 1) + '  /  0' + views.length;
  return (
    <section className={'visit visit--' + hero} aria-label={name + ' on a phone'}>
      <div className="visit-heading">
        <p className="small">{discipline} &nbsp; / &nbsp; {context || detail}</p>
        <h1 className="case-name">{name}</h1>
        <p className="lead">{headline}</p>
      </div>
      <button type="button" className="visit-stage" onClick={() => zoom.current.showModal()}
        aria-label={'Enlarge screen ' + (index + 1) + ', ' + view.label} aria-haspopup="dialog">
        <span className="visit-counter small" aria-hidden="true">{number}</span>
        <span className="visit-device">
          <img key={view.key} src={file + '.webp'} width="659" height="1392" alt={view.alt}
            srcSet={file + '-small.webp 420w, ' + file + '.webp 659w'}
            sizes="(max-width: 760px) 190px, min(20vw, 320px)" fetchPriority="high" />
        </span>
        <span className="visit-zoom small">Zoom <Arrow /></span>
      </button>
      <div className="visit-story">
        <div className="visit-steps" role="group" aria-label="Choose a screen">
          {views.map(({key, label}, i) =>
            <button key={key} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
              <span aria-hidden="true">0{i + 1}</span>{label}
            </button>
          )}
        </div>
        <p aria-live="polite" aria-atomic="true">{view.copy}</p>
        <div className="visit-actions">
          <Link className="btn" to={enquiryFor(service, id)} reloadDocument>{cta || commissions[service].cta} <Arrow direction="right" /></Link>
          {id === 'petvet' && <Link className="link" to={enquiryFor(caseEnquiries['petvet-art'].service, 'petvet-art')} reloadDocument>Ask about the 3D artwork</Link>}
          {id !== 'petvet' && <a className="link" href="#project-screens">See the desktop view <Arrow direction="down" /></a>}
        </div>
      </div>
      <dialog ref={zoom} className="visit-lightbox" aria-label={name + ', ' + view.label}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') step(-1);
          if (event.key === 'ArrowRight') step(1);
        }}
        onClick={event => {
          if (event.target === event.currentTarget || event.target.tagName === 'IMG') zoom.current.close();
        }}>
        <img src={file + '.webp'} alt={view.alt} loading="lazy" width="659" height="1392" />
        <div className="visit-controls">
          <button type="button" onClick={() => zoom.current.close()}>Close <span aria-hidden="true">×</span></button>
          <button type="button" aria-label="Previous screen" onClick={() => step(-1)}><Arrow direction="left" /></button>
          <span className="small" aria-live="polite">{number} {view.label}</span>
          <button type="button" aria-label="Next screen" onClick={() => step(1)}><Arrow direction="right" /></button>
        </div>
      </dialog>
    </section>
  );
}
