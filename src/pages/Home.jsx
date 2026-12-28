import { Link } from 'react-router-dom';
import Sculpture from '../components/Sculpture';
import Arrow from '../components/Icon';
import { RichImage, ProjectArtwork } from '../components/ProjectArtwork';
import { caseStudies } from '../data/edition';
import FilmShowcase from '../components/FilmShowcase';
import { services } from '../data/site';
import './Home.css';

export default function Home() {
  return (
    <>
      <section className="hero" data-theme="dark">
        <div className="container hero__inner">
          <Sculpture />
          <div className="hero__copy">
            <h1>Lovelace <span>Design Studio</span></h1>
            <p>We design identities and build websites from our studio in Punjab, India.</p>
          </div>
          <a href="#selected" className="hero__scroll">
            <span className="circle"><Arrow direction="down" /></span> Selected work
          </a>
        </div>
      </section>
      <section id="selected" className="container selection">
        <div className="selection__head">
          <h2>Selected work</h2>
          <Link className="link" to="/work">All projects <Arrow direction="right" /></Link>
        </div>
        <FilmShowcase />
        <div className="selection__grid">
          {caseStudies.map(p => (
            <Link to={'/work/' + p.id} className="selection__project" key={p.id}>
              <div className="selection__art">
                <ProjectArtwork kind={'cover-' + p.hero} sizes="(max-width: 760px) 90vw, 45vw" alt={p.coverAlt || p.imageAlt} />
              </div>
              <div className="selection__caption">
                <h3>{p.name}</h3>
                <span className="small">{p.discipline}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="studio-intro">
        <div className="container">
          <figure>
            <RichImage file="studio-portrait.webp" alt="Lovepreet Singh" />
            <figcaption className="small">Lovepreet Singh, founder</figcaption>
          </figure>
          <div className="studio-intro__story">
            <h2>Inside Lovelace</h2>
            <p className="lead">For Purani Dhun we had 369 records to illustrate. We wrote a little program to draw a rangoli for each one.</p>
            <p>That’s the sort of problem Lovepreet started the studio for. Sometimes the best drawing tool on the table is a few lines of code.</p>
            <Link to="/about" className="link">Meet the studio <Arrow direction="right" /></Link>
          </div>
        </div>
      </section>
      <section className="container section home-services">
        <h2>What we do</h2>
        <div>
          {services.map(service => (
            <Link to={'/services#' + service.id} key={service.id}>
              <h3>{service.title}</h3><Arrow direction="right" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
