import { services } from '../data/site';
import Arrow from './Icon';
import './Editions.css';

export default function Editions(){
  return <section className="container studio-editions" id="editions">
    <div className="editions-heading">
      <div><h2>Lovelace Editions</h2><p>Three fictional brands. Try the websites we made for them.</p></div>
      <a className="link" href="/editions/">See all three <Arrow /></a>
    </div>
    <div className="editions-row">
      {services.filter(item => item.edition).map(({ edition:{ slug, product, cta, alt } }) =>
        <a key={slug} href={'/editions/'+slug+'/'}>
          <figure><img src={'/editions/'+slug+'/share.jpg'} width="1200" height="630" alt={alt} loading="lazy" /></figure>
          <h3>{product}</h3><span className="small">{cta} <Arrow /></span>
        </a>
      )}
    </div>
  </section>;
}
