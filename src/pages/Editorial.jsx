import { useState } from 'react';
import Arrow from '../components/Icon';
import RangoliCard from '../components/RangoliCard';
import { Link, useParams } from 'react-router-dom';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { process } from '../data/site';
import { caseStudies, notes } from '../data/edition';
import Missing from './Missing';

function ChapterEnd({ to, label }) {
  return (
    <div className="chapter-end">
      <span>Up next</span>
      <Link to={to}>{label} <Arrow direction="right" /></Link>
    </div>
  );
}
const questions = [
  [
    'Who needs this?',
    'For a music archive, it might be someone who remembers a song but cannot name it. For a veterinary practice, it might be a family trying to arrange a home visit. Describe the person first.',
  ],
  [
    'What should they be able to do?',
    'Pick one thing that must be easy on a phone. That might be playing a record, understanding a service, or sending an enquiry. The answer guides the first screen.',
  ],
  [
    'What do you already have?',
    'A working site, a rough sketch, a catalogue or a folder of photographs can all be starting points. We look at what is worth keeping before drawing anything new.',
  ],
];
export function Brief() {
  return (
    <article className="studio-detail content">
      <h1 className="display">The brief</h1>
      <div className="reading-head">
        <p className="lead">A few rough answers will give us enough to start a conversation.</p>
        <Link className="link" to="/contact">Send your brief <Arrow direction="right" /></Link>
      </div>
      <div className="disclosures">
        {questions.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      <ChapterEnd to="/method" label="Our method" />
    </article>
  );
}
export function Method() {
  return (
    <article className="studio-detail content">
      <h1 className="display">How we work</h1>
      <ol className="steps">
        {process.map((s) => (
          <li key={s.step}>
            <span>{s.step}</span>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
      <ChapterEnd to="/services" label="Services" />
    </article>
  );
}
export function Notes() {
  return (
    <section className="studio-detail content">
      <h1 className="display">Studio notes</h1>
      <div className="notes-list">
        {notes.map((n) => {
          const p = caseStudies.find((c) => c.id === n.project);
          return (
            <Link to={'/notes/' + n.id} key={n.id}>
              <ProjectArtwork kind={'tile-' + p.hero} />
              <div>
                <span>{n.subject}</span>
                <h2>{n.title}</h2>
              </div>
              <Arrow direction="right" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
export function Note() {
  const { id } = useParams();
  const [turning, setTurning] = useState(false);
  const note = notes.find((n) => n.id === id);
  if (!note) return <Missing />;
  const p = caseStudies.find((c) => c.id === note.project);
  return (
    <article className="studio-detail content note">
      <Link className="backlink" to="/notes">
        <Arrow direction="left" /> All notes
      </Link>
      <div className="note-layout">
        <div>
          <p className="note-subject">{note.subject}</p>
          <h1>{note.title}</h1>
          {note.body.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <Link className="btn" to={'/work/' + p.id}>View {p.name}</Link>
        </div>
        {p.id === 'purani-dhun' ? (
          <figure className="note-rangoli">
            <div className={turning ? 'pattern turning' : 'pattern'}><RangoliCard /></div>
            <figcaption className="small">
              <span>One pattern from the collection</span>
              <button className="link" onClick={() => setTurning(!turning)}>
                {turning ? 'Pause' : 'Turn the rings'}
              </button>
            </figcaption>
          </figure>
        ) : (
          <ProjectArtwork kind="tile-courtyard" alt="Illustrated courtyard on Petvet Care’s website" priority />
        )}
      </div>
    </article>
  );
}
