import { useState } from 'react';
import { Link } from 'react-router-dom';
import { commissions, enquiryFor } from '../data/enquiry';
import Arrow from './Icon';
import './ProjectGuide.css';

export function ProjectGuide() {
  const [id, setId] = useState('web-design-mohali');
  const project = commissions[id];
  return <section id="plan" className="project-guide" aria-labelledby="guide-title">
    <div>
      <h2 id="guide-title">Where should we start?</h2>
      <label htmlFor="project-goal">Choose the closest match</label>
      <select id="project-goal" value={id} onChange={event=>setId(event.target.value)}>
        {Object.entries(commissions).map(([key, item])=><option key={key} value={key}>{item.title}</option>)}
      </select>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <p>{project.start}</p>
      <p className="small">{project.cost}</p>
      <Link className="link" to={enquiryFor(id)} reloadDocument>{project.cta} <Arrow direction="right" /></Link>
    </div>
  </section>;
}

export function Invitation({id, question, children}) {
  return <section className="project-invitation">
    <h2>{question}</h2>
    <div><p>{children}</p>
      <Link className="link" to={id ? enquiryFor(id) : '/contact/'} reloadDocument>
        {id ? commissions[id].cta : 'Ask for an estimate'} <Arrow direction="right" />
      </Link>
    </div>
  </section>;
}
