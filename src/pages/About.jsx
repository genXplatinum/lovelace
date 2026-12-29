import { Link } from 'react-router-dom';
import { founder, founderGallery } from '../data/site';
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
          <img src="/media/g-boardroom-1200.webp"
            srcSet="/media/g-boardroom-480.webp 480w, /media/g-boardroom-800.webp 800w, /media/g-boardroom-1200.webp 1200w, /media/g-boardroom.jpg 2000w"
            sizes="(max-width: 820px) 150vw, min(88vw,1745px)" width="2000" height="848"
            alt="Lovepreet and colleagues around a meeting table" fetchPriority="high" />
        </figure>
        <div>
          <p className="lead">In our first conversation, we’ll probably ask you to show us how you work.</p>
          <p>A vet in Darbhanga makes house calls. At a training institute, the team has to match each payment to a student. Knowing what happens before someone opens a website changes what we put on the screen.</p>
          <Link className="link" to="/method/">How we work <Arrow direction="right" /></Link>
        </div>
      </div>
      <section className="about__founder" id="lovepreet-singh">
        <div>
          <p className="small">{founder.role}</p>
          <h2>{founder.name}</h2>
          {founder.bio.map(text => <p key={text}>{text}</p>)}
          <div className="about__reading">
            <Link to="/story/" className="link">Read our story <Arrow direction="right" /></Link>
            <a className="link" href="https://misterlove.in/" target="_blank" rel="noreferrer">misterlove.in <Arrow /></a>
          </div>
        </div>
        <img src="/projects/studio-portrait-480.webp"
          srcSet="/projects/studio-portrait-480.webp 480w, /projects/studio-portrait-760.webp 760w, /projects/studio-portrait.webp 1200w"
          sizes="(max-width: 820px) min(72vw,380px), min(32vw,650px)" width="1200" height="1500" alt={founder.name} loading="lazy" decoding="async" />
      </section>
      <figure className="about__quote">
        <blockquote>“{founder.quote}”</blockquote>
        <figcaption>{founder.name}</figcaption>
      </figure>
      <div className="about__album">
        {[0, 5, 3].map((i, index) => {
          const f = founderGallery[i], base = '/' + f.src.replace(/\.jpg$/, '');
          const sizes = index === 0 ? '(max-width: 820px) 90vw, min(45vw,940px)' : '(max-width: 820px) 43vw, min(22vw,440px)';
          const [width, height] = index === 0 ? [1600,893] : [768,1376];
          return <img key={i} loading="lazy" decoding="async" src={base + '-480.webp'}
            srcSet={base + '-480.webp 480w, ' + (index === 0 ? base + '-800.webp 800w, ' + base + '-1200.webp 1200w, ' + base + '.jpg 1600w' : base + '.jpg 768w')}
            sizes={sizes} width={width} height={height} alt={f.caption} />;
        })}
      </div>
      <div className="about__facts" id="lovepreet-singh-net-worth">
        <h2>See what we make</h2>
        <p>Our work spans websites, interaction design, visual identity and web applications. Explore the projects themselves to see how the studio approaches each brief.</p>
        <Link className="link" to="/work/">Selected work <Arrow direction="right" /></Link>
      </div>
    </article>
  );
}
