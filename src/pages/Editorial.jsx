import Arrow from '../components/Icon';
import { Link, useParams } from 'react-router-dom';
import { ProjectArtwork } from '../components/ProjectArtwork';
import StudioPhoto from '../components/StudioPhoto';
import Stamp from '../components/Stamp';
import { process } from '../data/site';
import { caseStudies, notes } from '../data/edition';
import { noteBodies } from '../data/note-bodies';
import Missing from './Missing';
import { Invitation } from '../components/ProjectGuide';

function ChapterEnd({ to, label }) {
  return <div className="chapter-end">
    <span>Up next</span><Link to={to}>{label} <Arrow direction="right" /></Link>
  </div>;
}

const questions = [
  ['Who needs this?', 'Start with one person. A listener remembers a song but cannot name it. A family wants to know if the vet will come to their home. What are they trying to find out?'],
  ['What should they be able to do?', 'Pick one thing to try on a phone. Play a record, check a delivery area or ask for a price. That gives us a way to test the first screen.'],
  ['What do you already have?', 'A shop link, a pencil sketch, a catalogue or a folder of photographs will do. Tell us what you’d like to keep.'],
  ['Is there a date to work towards?', 'If a trade fair opens in six weeks, tell us what people will need on the day. We can price the launch separately from the rest.'],
];

export function Brief() {
  return <article className="studio-detail content brief">
    <header className="method-opening">
      <div>
        <h1 className="display">The brief</h1>
        <p className="lead">A few lines about the last customer who called you can give us enough to start.</p>
        <Link className="btn" to="/contact/" reloadDocument>Send your brief <Arrow direction="right" /></Link>
      </div>
      <aside className="example-letter">
        <Stamp />
        <span className="small">Example brief</span>
        <p>Dear Lovelace,</p>
        <p>We make furniture in Jaipur. People choose a finish over WhatsApp, then our team copies the details into a quote.</p>
        <p>Could customers send us their choices straight from the website?</p>
      </aside>
    </header>
    <section className="service-chapter">
      <h2>Writing your first message</h2>
      <div className="disclosures">
        {questions.map(([q,a],i) => <details key={q} open={i===0}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
    <ChapterEnd to="/method/" label="Our method" />
  </article>;
}

const frames = [
  <StudioPhoto key="briefing" name="briefing" sizes="(max-width:760px) 90vw, 36vw" />,
  <StudioPhoto key="proofs" name="proofs" sizes="(max-width:760px) 90vw, 36vw" />,
  <img key="studio" src="/editions/varro/studio-sm.webp" alt="The Varro coupé under studio lights" width="720" height="405" loading="lazy" />,
  <img key="road" src="/editions/varro/road-sm.webp" alt="The copper Varro S1 on the road" width="720" height="405" loading="lazy" />
];
export function Method() {
  return <article className="studio-detail content method">
    <header className="method-opening">
      <div>
        <h1 className="display">How we work</h1>
        <p className="lead">You’ll see a sketch, then a working link you can open on your phone.</p>
        <a href="#process" className="link">Follow a project <Arrow direction="down" /></a>
      </div>
      <StudioPhoto name="team" sizes="(max-width: 760px) 92vw, min(48vw,910px)" priority />
    </header>
    <ol className="steps" id="process">
      {process.map((s,i) => <li key={s.step}>
        <div className="step-frame">{frames[i]}<span aria-hidden="true">{s.step}</span></div>
        <div>
          <h2>{s.title}</h2><p>{s.body}</p>
          {i===0 && <Link className="link" to="/the-brief/">See an example brief <Arrow direction="right" /></Link>}
          {i===3 && <a className="link" href="/editions/varro/">Try the Varro concept <Arrow direction="right" /></a>}
        </div>
      </li>)}
    </ol>
    <Invitation question="Working towards a launch date?">Tell us the date and what has to work on day one. We’ll explain what it costs to get there and which pieces can wait.</Invitation>
    <ChapterEnd to="/services/" label="Services" />
  </article>;
}

const teasers = {
  'a-pattern-for-every-record': 'A little window in a cassette did the job of a progress bar. We wanted to bring that feeling to the music player at Purani Dhun.',
  'a-door-into-the-courtyard': 'What should a family see first when the vet makes house calls?',
  'website-or-app': 'The difference between looking up a fee and recording a payment.',
  'when-3d-helps': 'The courtyard can wait a moment. A sick animal can’t.'
};

function NotePicture({ project, screen, priority }) {
  if (!screen) return <ProjectArtwork kind={'cover-'+project.hero} priority={priority} alt={project.coverAlt}
    sizes={priority ? '(max-width: 760px) 90vw, 52vw' : '(max-width: 760px) 90vw, 30vw'} />;
  const file='/projects/'+project.image;
  const widths = project.mobile ? [['-compact',540],['-small',1000],['',1800]] : [['-720',720],['-1000',1000],['',1440]];
  return <img src={file+widths[1][0]+'.webp'} alt={project.imageAlt} loading={priority?'eager':'lazy'}
    srcSet={widths.map(([key,w])=>file+key+'.webp '+w+'w').join(', ')}
    sizes="(max-width:760px) 90vw, 44vw" width="1000" height={project.mobile?680:681} />;
}
export function Notes() {
  return <section className="studio-detail content">
    <h1 className="display">Studio notes</h1>
    <div className="notes-list">
      {notes.map((n,i) => {
        const p = caseStudies.find(c=>c.id===n.project);
        return <Link to={'/notes/'+n.id+'/'} key={n.id}>
          <div className="note-cover"><NotePicture project={p} screen={n.id==='when-3d-helps'} priority={i===0} /></div>
          <div>
            <span className="small">{n.subject}</span>
            <h2>{n.title}</h2>
            <p>{teasers[n.id]}</p>
            <span className="link">Read note <Arrow direction="right" /></span>
          </div>
        </Link>;
      })}
    </div>
  </section>;
}

export function Note() {
  const { id } = useParams();
  const note = notes.find(n=>n.id===id);
  if (!note) return <Missing />;
  const p = caseStudies.find(c=>c.id===note.project);
  const reverse = id==='when-3d-helps';
  const [lead, ...body] = noteBodies[id];
  const takeaway = body.length > 2 ? body.pop() : null;
  const next = notes[(notes.indexOf(note)+1)%notes.length];
  return <article className="studio-detail content note">
    <Link className="backlink" to="/notes/"><Arrow direction="left" /> All notes</Link>
    <header className="note-layout">
      <div>
        <p className="note-subject">{note.subject}</p>
        <h1>{note.title}</h1>
        <p className="lead">{lead}</p>
      </div>
      <NotePicture project={p} screen={reverse} priority />
    </header>
    <div className="note-layout note-reading">
      <figure><NotePicture project={p} screen={!reverse} />
        <figcaption className="small">{reverse ? p.coverAlt : p.mobile ? p.imageAlt : p.caption}</figcaption>
      </figure>
      <div>
        {body.map(t=><p key={t}>{t}</p>)}
        <Link className="link" to={'/work/'+p.id+'/'}>View {p.name} <Arrow direction="right" /></Link>
      </div>
    </div>
    {takeaway && <aside className="note-prompt"><h2>For your brief</h2><p>{takeaway}</p></aside>}
    <ChapterEnd to={'/notes/'+next.id+'/'} label={next.title} />
  </article>;
}
