import { Link } from 'react-router-dom';
import { founder } from '../data/site';
import StudioPhoto, { AlbumPhoto } from '../components/StudioPhoto';
import Arrow from '../components/Icon';
import './About.css';

export default function About() {
  return (
    <article className="container about">
      <div className="page-head">
        <h1>About our design studio</h1>
        <p>Independent since 2024. Based in Mohali, Punjab, with work across India, London and Dubai.</p>
      </div>
      <div className="about__opening">
        <figure>
          <StudioPhoto name="listening" sizes="(max-width: 820px) 92vw, min(52vw,995px)" priority />
        </figure>
        <div>
          <p className="lead">In our first conversation, we’ll probably ask you to show us how you work.</p>
          <p>A vet in Darbhanga makes house calls. At a training institute, the team has to match each payment to a student. Knowing what happens before someone opens a website changes what we put on the screen.</p>
          <div className="about__reading">
            <Link className="link" to="/method/">How we work <Arrow direction="right" /></Link>
            <a className="link" href="#studio-photos">Studio photographs <Arrow direction="down" /></a>
          </div>
        </div>
      </div>
      <section className="about__founder" id="lovepreet-singh">
        <div>
          <p className="small">{founder.role}</p>
          <h2>{founder.name}</h2>
          {founder.bio.map(text => <p key={text}>{text}</p>)}
          <div className="about__origin" id="why-lovelace">
            <h3>Why Lovelace</h3>
            <p>While studying at the Indian School of Ethical Hacking (ISOEH) in Kolkata, Lovepreet was inspired by Ada Lovelace's work on Charles Babbage's Analytical Engine. In 1843, she saw possibilities for computing beyond arithmetic. That idea of engineering as a creative discipline stayed with him and gave the studio its name.</p>
            <p>The studio began in October, the same month as <a href="https://findingada.com/">Ada Lovelace Day</a>, which celebrates the achievements of women in science, technology, engineering and mathematics.</p>
          </div>
          <div className="about__reading">
            <Link to="/story/" className="link">Read our story <Arrow direction="right" /></Link>
            <a className="link" href="https://misterlove.in/" target="_blank" rel="noreferrer">misterlove.in <Arrow /></a>
          </div>
        </div>
        <StudioPhoto name="portrait" sizes="(max-width: 820px) min(74vw,380px), min(32vw,610px)" />
      </section>
      <figure className="about__quote">
        <blockquote>“{founder.quote}”</blockquote>
        <figcaption>{founder.name}</figcaption>
      </figure>
      <section className="about__photos" id="studio-photos" aria-label="Studio photographs">
        <h2>Inside the studio</h2>
        <div className="about__album">
          <StudioPhoto album name="briefing" sizes="(max-width: 820px) 92vw, min(48vw,930px)" />
          <StudioPhoto album name="board-notes" sizes="(max-width: 820px) 44vw, min(22vw,420px)" />
          <StudioPhoto album name="proofs" sizes="(max-width: 820px) 44vw, min(22vw,420px)" />
        </div>
        <div className="about__archive">
          <AlbumPhoto src="/media/g-boardroom-480.webp"
            srcSet="/media/g-boardroom-480.webp 480w, /media/g-boardroom-800.webp 800w, /media/g-boardroom-1200.webp 1200w, /media/g-boardroom.jpg 2000w"
            sizes="(max-width: 820px) 92vw, min(36vw,680px)" width="2000" height="848"
            alt="Lovepreet and colleagues around a meeting table" loading="lazy" decoding="async" />
          <AlbumPhoto src="/media/g-desk-480.webp" srcSet="/media/g-desk-480.webp 480w, /media/g-desk.jpg 768w"
            sizes="(max-width: 820px) 26vw, min(9vw,160px)" width="768" height="1376"
            alt="Lovepreet working at his desk" loading="lazy" decoding="async" />
          <AlbumPhoto src="/projects/studio-portrait-480.webp"
            srcSet="/projects/studio-portrait-480.webp 480w, /projects/studio-portrait-760.webp 760w, /projects/studio-portrait.webp 1200w"
            sizes="(max-width: 820px) 38vw, min(12vw,230px)" width="1200" height="1500"
            alt="Lovepreet Singh seated in a blue armchair" loading="lazy" decoding="async" />
          <AlbumPhoto src="/media/g-advisory-480.webp" srcSet="/media/g-advisory-480.webp 480w, /media/g-advisory.jpg 768w"
            sizes="(max-width: 820px) 26vw, min(9vw,160px)" width="768" height="1376"
            alt="Lovepreet in a one to one conversation" loading="lazy" decoding="async" />
          <AlbumPhoto src="/media/g-keynote-480.webp"
            srcSet="/media/g-keynote-480.webp 480w, /media/g-keynote-800.webp 800w, /media/g-keynote-1200.webp 1200w, /media/g-keynote.jpg 1600w"
            sizes="(max-width: 820px) 92vw, min(27vw,510px)" width="1600" height="893"
            alt="Lovepreet speaking at SecurityVerse" loading="lazy" decoding="async" />
        </div>
      </section>
      <div className="about__facts" id="lovepreet-singh-net-worth">
        <h2>What are you working on?</h2>
        <p>Send us a page you want to change or a photograph of something you make. Tell us what a customer asked you about it this week.</p>
        <Link className="link" to="/contact/" reloadDocument>Write to the studio <Arrow direction="right" /></Link>
      </div>
    </article>
  );
}
