import { Link, useParams } from 'react-router-dom';
import { Action } from '../components/StudioShell';
import { ProjectArtwork, RichImage } from '../components/ProjectArtwork';
import { services, process, founder } from '../data/site';
import { caseStudies, notes } from '../data/edition';
import { Missing } from './Work';

function ChapterEnd({ to, label }) {
  return (
    <div className="chapter-end">
      <span>Continue</span>
      <Link to={to}>{label}</Link>
    </div>
  );
}
export function About() {
  return (
    <article className="page content">
      <h1 className="display">The studio.</h1>
      <div className="studio-spread">
        <div>
          <p className="standfirst">
            Design and development at the same table.
          </p>
          <p className="body-copy">
            Lovelace is an independent studio founded by Lovepreet Singh in
            Mohali, India. We work on identities, websites and digital products
            with teams in India and abroad.
          </p>
          <p className="body-copy">
            Our projects range from a listening room for old records to a
            veterinary practice in Bihar. Each starts with a question about the
            people who will use it.
          </p>
        </div>
        <figure>
          <RichImage
            file="studio-portrait"
            alt="Lovepreet Singh, founder of Lovelace"
          />
          <figcaption>
            Lovepreet Singh, founder and managing director
          </figcaption>
        </figure>
      </div>
      <details className="long-detail">
        <summary>More about the founder</summary>
        {founder.bio.slice(0, 2).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          {founder.netWorth.statement} {founder.netWorth.disclosure}
        </p>
        <a
          className="text-link"
          href="https://misterlove.in/"
          target="_blank"
          rel="noreferrer"
        >
          Founder’s personal site
        </a>
      </details>
      <ChapterEnd to="/the-brief" label="The brief" />
    </article>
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
    <article className="page content">
      <h1 className="display">The brief.</h1>
      <div className="reading-head">
        <h2>Three questions before the first sketch.</h2>
        <p>These are the questions we would bring to our first conversation.</p>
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
    <article className="page content">
      <h1 className="display">Method.</h1>
      <div className="reading-head">
        <h2>From a conversation to a working site.</h2>
      </div>
      <ol className="steps">
        {process.map((s) => (
          <li key={s.step}>
            <span>{s.step}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
      <ChapterEnd to="/services" label="Services" />
    </article>
  );
}
export function Services() {
  return (
    <article className="page content">
      <h1 className="display">Services.</h1>
      <div className="reading-head">
        <h2>What do you need to make?</h2>
        <p>
          Come to us for one part of a project, or bring us in from the first
          sketch through launch.
        </p>
      </div>
      <div className="disclosures services">
        {services.map((s, i) => (
          <details key={s.id} open={i === 0}>
            <summary>{s.title}</summary>
            <div className="service-body">
              <p>{s.summary}</p>
              <ul>
                {s.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </details>
        ))}
      </div>
      <ChapterEnd to="/work" label="Our work" />
    </article>
  );
}
export function Notes() {
  return (
    <section className="page content">
      <h1 className="display">Studio notes.</h1>
      <div className="work-preface">
        <p>Decisions from inside our projects.</p>
      </div>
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
    <article className="page content note">
      <Link className="backlink" to="/notes">
        All notes
      </Link>
      <div className="note-layout">
        <div>
          <p className="note-subject">{note.subject}</p>
          <h1>{note.title}.</h1>
          {note.body.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <Action to={'/work/' + p.id}>View {p.name}</Action>
        </div>
        <ProjectArtwork
          kind={'tile-' + p.hero}
          alt={p.name + ' project artwork'}
          priority
        />
      </div>
    </article>
  );
}
