import { useEffect, useRef } from 'react';
import { mountOpening } from '../components/opening';
import { Link } from 'react-router-dom';
import Reel from '../components/Reel';
import SocialLinks from '../components/SocialLinks';
import Sculpture from '../components/Sculpture';
import Arrow from '../components/Icon';
import StudioPhoto from '../components/StudioPhoto';
import Gallery from '../components/Gallery';
import Press from '../components/Press';
import { StoryPreview } from '../components/StoryLine';
import { services } from '../data/site';
import { enquiryFor } from '../data/enquiry';
import './Home.css';

export default function Home() {
  const opening = useRef(null);
  useEffect(() => mountOpening(opening.current), []);
  return (
    <>
      <section ref={opening} className="container opening" aria-label="Lovelace Design Studio">
        <div className="nameplate">
          <h1 className="studio-name">Lovelace Design Studio</h1>
          <img src="/studio-type.svg" width="6679" height="1600" alt="" fetchPriority="high" />
          <div className="knot">
            <Sculpture />
          </div>
        </div>
        <div className="opening__info">
          <p>We design websites, apps and visual identities from our studio in Mohali, India.</p>
          <div className="opening__actions">
            <Reel />
            <SocialLinks variant="intro" />
          </div>
        </div>
      </section>
      <Gallery home />
      <section className="container studio-intro" id="story">
        <figure>
          <StudioPhoto album name="portrait" sizes="(max-width: 760px) 90vw, min(31vw,590px)" />
          <figcaption className="small">Lovepreet Singh, founder
            <Link to="/about/" className="link">Meet the studio <Arrow direction="right" /></Link>
          </figcaption>
        </figure>
        <StoryPreview />
      </section>
      <Press />
      <section className="container section home-services">
        <div className="home-service-heading"><h2>Services</h2>
          <p>Already have a site? Send us the page your customers get stuck on. We can start there.</p>
          <Link to={enquiryFor('web-design-mohali','site-review')} reloadDocument className="link">Ask for an estimate <Arrow direction="right" /></Link>
          <a className="link" href="/editions/">Try our three concept sites <Arrow direction="right" /></a></div>
        <div>
          {services.map(service => (
            <Link to={service.page} key={service.id}>
              {service.title}<Arrow direction="right" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
