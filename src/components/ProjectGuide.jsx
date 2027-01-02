import { useState } from 'react';
import { Link } from 'react-router-dom';
import { caseEnquiries, commissions, enquiryFor } from '../data/enquiry';
import Arrow from './Icon';
import ServicePrint from './ServicePrint';
import './ProjectGuide.css';

// Keep the visitor's goal separate from the categories used by the studio inbox.
const goals = {
  'web-design-mohali': '3d',
  'site-review': null,
  '3d-websites': 'product-launches',
  'web-application': 'cohort',
  branding: 'brand',
  shopify: 'grow',
  'product-launches': 'product-launches',
  'art-direction': 'art-direction',
  'product-finders': 'product-finders',
};
const goalDetails = id => commissions[id] || caseEnquiries[id];

export function ProjectGuide() {
  const [id, setId] = useState('web-design-mohali');
  const project = goalDetails(id);
  const url = project.service ? enquiryFor(project.service, id) : enquiryFor(id);
  return <section id="plan" className="project-guide" aria-labelledby="guide-title">
    <div>
      <h2 id="guide-title">Where should we start?</h2>
      <label htmlFor="project-goal">Choose the closest match</label>
      <select id="project-goal" value={id} onChange={event=>setId(event.target.value)}>
        {Object.keys(goals).map(key=><option key={key} value={key}>{goalDetails(key).title}</option>)}
      </select>
      {goals[id] ? <ServicePrint key={id} id={goals[id]} /> :
        <Link className="link" to="/work/petvet/">Explore Petvet’s first screen <Arrow direction="right" /></Link>}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <p>{project.start}</p>
      <p className="small">{project.cost}</p>
      <Link className="btn" to={url} reloadDocument>{project.cta} <Arrow direction="right" /></Link>
    </div>
  </section>;
}

export function Invitation({id, project, question, children}) {
  return <section className="project-invitation">
    <h2>{question}</h2>
    <div><p>{children}</p>
      <Link className="link" to={id ? enquiryFor(id, project) : '/contact/'} reloadDocument>
        {id ? caseEnquiries[project]?.cta || commissions[id].cta : 'Ask for an estimate'} <Arrow direction="right" />
      </Link>
    </div>
  </section>;
}
