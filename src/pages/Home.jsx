import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reel from '../components/Reel';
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
      <section className="container opening" aria-label="Lovelace Design Studio">
        <div className="nameplate">
          <h1 className="studio-name">Lovelace Design Studio</h1>
          <img src="/studio-type.svg" width="6679" height="1600" alt="" fetchPriority="high" />
          <div className="knot">
            <Sculpture finish={finish} onFinish={setFinish} suspended={watching} />
          </div>
        </div>
        <div className="opening__info">
          <p>We design websites, apps and visual identities from our studio in Mohali, India.</p>
          <Reel active={watching} setActive={setWatching} />
        </div>
      </section>
      <Gallery home />
      <section className="container studio-intro">
        <figure>
          <RichImage file="studio-portrait.webp" alt="Lovepreet Singh, founder of Lovelace" />
          <figcaption className="small">Lovepreet Singh, founder</figcaption>
        </figure>
        <div>
          <h2>Inside Lovelace</h2>
          <p>Lovepreet built his first website at ten. In 2024, he opened Lovelace in Mohali.</p>
          <p>The people who draw the first screens also write the code. For Purani Dhun, that meant figuring out how much tape should sit on each reel halfway through a song.</p>
          <Link to="/about" className="link">Meet the studio <Arrow direction="right" /></Link>
        </div>
      </section>
      <section className="container section home-services">
        <h2>Services</h2>
        <div>
          {services.map(service => (
            <Link to={'/services#' + service.id} key={service.id}>
              {service.title}<Arrow direction="right" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
