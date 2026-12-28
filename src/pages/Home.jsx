import { useState } from 'react';
import Reel from '../components/Reel';
import { Link } from 'react-router-dom';
import Sculpture from '../components/Sculpture';
import Arrow from '../components/Icon';
import { RichImage } from '../components/ProjectArtwork';
import Gallery from '../components/Gallery';
import { services } from '../data/site';
import './Home.css';

export default function Home() {
  const [finish, setFinish] = useState(0);
  const [watching, setWatching] = useState(false);
  return (
    <>
      <section className="hero" data-finish={finish}>
        <div className="container hero__inner">
          <Sculpture finish={finish} onFinish={setFinish} suspended={watching} />
          <div className="hero__copy">
            <h1>Lovelace <span>Design Studio</span></h1>
            <p>We design identities and build websites from our studio in Punjab, India.</p>
            <Reel active={watching} setActive={setWatching} />
          </div>
          <a href="#selected" className="hero__scroll">
            <span className="hero__down"><Arrow direction="down" /></span> Selected work
          </a>
        </div>
      </section>
      <Gallery home />
      <section className="studio-intro" data-theme="dark">
        <div className="container">
          <figure>
            <RichImage file="studio-portrait.webp" alt="Lovepreet Singh" />
            <figcaption>Lovepreet Singh</figcaption>
          </figure>
          <div className="studio-intro__story">
            <h2>The studio</h2>
            <p className="lead">Lovepreet Singh made his first website at ten. In 2024, he opened Lovelace in Mohali.</p>
            <p>Here, a designer’s tools include code. For Purani Dhun, that meant writing a program to draw a different rangoli for each of the 369 records in the collection.</p>
            <Link to="/about" className="link">Meet the studio <Arrow direction="right" /></Link>
          </div>
        </div>
      </section>
      <section className="container section home-services">
        <h2>What we do</h2>
        <div>
          {services.map(service => (
            <Link to={'/services#' + service.id} key={service.id}>
              <div><h3>{service.title}</h3><p className="small">{service.scope}</p></div><Arrow direction="right" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
