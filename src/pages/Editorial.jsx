import Arrow from '../components/Icon';
import { Link, useParams } from 'react-router-dom';
import { ProjectArtwork } from '../components/ProjectArtwork';
import StudioPhoto from '../components/StudioPhoto';
import { process } from '../data/site';
import { caseStudies, notes } from '../data/edition';
import { noteBodies } from '../data/note-bodies';
import Missing from './Missing';
import { Invitation } from '../components/ProjectGuide';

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
        <Link className="link" to="/contact/">Send your brief <Arrow direction="right" /></Link>
      </div>
      <div className="disclosures">
        {questions.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      <Invitation question="What does a useful first message look like?">“We make furniture in Jaipur. People choose a finish over WhatsApp, then our team copies the details into a quote. Could customers send us their choices straight from the website?”</Invitation>
      <ChapterEnd to="/method/" label="Our method" />
    </article>
  );
}
export function Method() {
  return (
    <article className="studio-detail content">
      <div className="method-opening">
        <h1 className="display">How we work</h1>
        <StudioPhoto name="team" sizes="(max-width: 760px) 92vw, min(48vw,910px)" priority />
      </div>
      <ol className="steps">
        {process.map((s) => (
          <li key={s.step}>
            <span>{s.step}</span>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
      <Invitation question="Working towards a launch date?">Tell us the date and what has to work on day one. We can separate that from the pieces you could add later and explain how each affects the fee.</Invitation>
      <ChapterEnd to="/services/" label="Services" />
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
            <Link to={'/notes/' + n.id + '/'} key={n.id}>
              <ProjectArtwork kind={'cover-' + p.hero} sizes="(max-width: 620px) 25vw, 220px" />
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
  const note = notes.find((n) => n.id === id);
  if (!note) return <Missing />;
  const p = caseStudies.find((c) => c.id === note.project);
  return (
    <article className="studio-detail content note">
      <Link className="backlink" to="/notes/">
        <Arrow direction="left" /> All notes
      </Link>
      <div className="note-layout">
        <div>
          <p className="note-subject">{note.subject}</p>
          <h1>{note.title}</h1>
          {noteBodies[id].map((t) => (
            <p key={t}>{t}</p>
          ))}
          <Link className="btn" to={'/work/' + p.id + '/'}>View {p.name}</Link>
        </div>
        <figure className="note-art">
          <ProjectArtwork kind={'cover-' + p.hero} alt={p.coverAlt} priority sizes="(max-width: 850px) 95vw, 44vw" />
          <img src={'/projects/' + p.image + (p.mobile ? '-small.webp' : '-1000.webp')} width="1000" height={p.mobile ? 680 : 681} alt={p.imageAlt} loading="lazy" />
        </figure>
      </div>
    </article>
  );
}
