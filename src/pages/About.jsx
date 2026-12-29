import { Link } from 'react-router-dom';
import { founder, founderGallery } from '../data/site';
import Arrow from '../components/Icon';
import './About.css';

export default function About() {
  return (
    <article className="container about">
      <div className="page-head">
        <h1>The studio</h1>
        <p>Independent since 2024. Based in Mohali, Punjab, with work across India, London and Dubai.</p>
      </div>
      <div className="about__opening">
        <figure>
          <img src={import.meta.env.BASE_URL + 'media/g-boardroom.jpg'} alt="Lovepreet and colleagues around a meeting table" fetchPriority="high" />
        </figure>
        <div>
          <p className="lead">In our first conversation, we’ll probably ask you to show us how you work.</p>
          <p>A vet in Darbhanga makes house calls. At a training institute, the team has to match each payment to a student. Knowing what happens before someone opens a website changes what we put on the screen.</p>
          <Link className="link" to="/method">How we work <Arrow direction="right" /></Link>
        </div>
      </div>
      <section className="about__founder" id="lovepreet-singh">
        <div>
          <p className="small">{founder.role}</p>
          <h2>{founder.name}</h2>
          {founder.bio.map(text => <p key={text}>{text}</p>)}
          <div className="about__reading">
            <Link to="/story" className="link">Read our story <Arrow direction="right" /></Link>
            <a className="link" href="https://misterlove.in/" target="_blank" rel="noreferrer">misterlove.in <Arrow /></a>
          </div>
        </div>
        <img src={import.meta.env.BASE_URL + 'projects/studio-portrait.webp'} alt={founder.name} loading="lazy" />
      </section>
      <figure className="about__quote">
        <blockquote>“{founder.quote}”</blockquote>
        <figcaption>{founder.name}</figcaption>
      </figure>
      <div className="about__album">
        {[0, 5, 3].map(i => (
          <img key={i} loading="lazy" src={import.meta.env.BASE_URL + founderGallery[i].src} alt={founderGallery[i].caption} />
        ))}
      </div>
      <details className="about__facts" id="lovepreet-singh-net-worth">
        <summary>Founder profile & recognition</summary>
        <p>{founder.awards.join(', ')}.</p>
        <p className="small">{founder.netWorth.statement} {founder.netWorth.disclosure}</p>
      </details>
    </article>
  );
}
