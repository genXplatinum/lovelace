import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { chapters } from '../data/story';
import { StoryIndex } from '../components/StoryLine';
import Arrow from '../components/Icon';
import './Story.css';

function FirstPage() {
  const [source, setSource] = useState(false);
  return (
    <button className="terminal" onClick={() => setSource(!source)}
      aria-label={source ? 'Show the page' : 'Show the HTML behind Hello.'} aria-pressed={source}>
      <svg viewBox="0 0 640 500" aria-hidden="true">
        <defs>
          <pattern id="ink-lines" width="4" height="4" patternUnits="userSpaceOnUse">
            <path d="M0 1h4" stroke="#171715" strokeWidth=".7" />
          </pattern>
          <pattern id="keys" width="19" height="14" patternUnits="userSpaceOnUse">
            <rect x="1" y="1" width="16" height="11" rx="2" fill="#f8f6ef" stroke="#171715" strokeWidth="1.5" />
          </pattern>
        </defs>
        <g stroke="#171715" strokeWidth="3.2" strokeLinejoin="round">
          <path d="M223 376q-110 4-134 27l-49 45 332 28 136-34q105-17 15-36z" fill="url(#ink-lines)" stroke="none" />
          <path d="M397 349C676 315 438 457 569 423S505 406 495 436" strokeWidth="6" stroke="#f74420" fill="none" />
          <g transform="translate(110 47) skewY(4)">
            <path d="M19 1 135-33h206q24 0 24 25v256q0 21-13 27l-84 43Z" fill="#c1bbae" />
            <path d="m216 11 39-6 95-33-119-4-104 1L14 2Z" fill="#fffdf6" strokeWidth="2" />
            <path d="m274 240 91-43v52q0 18-13 24l-83 45Z" fill="url(#ink-lines)" />
            <path d="m266 311 88-45v25l-88 43H24v-26Z" fill="#312f2b" />
            <rect width="282" height="320" rx="19" fill="#f5edda" />
            <rect x="20" y="23" width="242" height="196" rx="19" fill="#aca699"/>
            <path d="M39 27h204l-15 18H56L26 178V43Z" fill="#777063" stroke="none"/>
            <rect x="34" y="37" width="214" height="167" rx="25" fill="#113f39"/>
            <path d="M49 82Q48 52 70 52h44" stroke="#f8f6ef" strokeWidth="4" strokeLinecap="round" opacity=".4" fill="none"/>
            <g fill="#fff9de" stroke="none" textAnchor="middle">
              {source ? <text className="source-text" x="141" y="127">&lt;h1&gt;Hello.&lt;/h1&gt;</text> :
                <text className="screen-type" x="141" y="137">Hello.</text>}
            </g>
            <path d="M152 256h95" strokeWidth="9" strokeLinecap="round" />
            <path d="M258 273h-19" stroke="#f74420" strokeWidth="6" />
            <g strokeWidth="3.6" strokeLinecap="round" stroke="#f74420" fill="none">
              {[0,120,240].map(a => <path key={a} d="M35 284c-5-10-2-20 7-20s12 10 7 20" transform={'rotate('+a+' 42 280)'} />)}
            </g>
            {Array.from({length:8},(_,i)=><path key={i} d={'M301 '+(44+6*i)+'l46-19'} />)}
          </g>
          <path d="M99 390 404 410 349 470 34 445v-12Z" fill="#aaa593" />
          <path d="M99 379 404 399 349 458 34 433Z" fill="#f5edda" />
          <g transform="matrix(1 .073 -.9 .69 105 387)">
            <rect width="280" height="56" fill="url(#keys)"/>
            <rect x="57" y="43" width="128" height="11" rx="2" fill="#f8f6ef" strokeWidth="1.5"/>
            <rect x="1" y="1" width="16" height="11" rx="2" fill="#f74420" strokeWidth="1.5"/>
          </g>
          <path d="M416 447q0-12 22-28 21-13 53 0 14 7 8 19l-22 22q-46 9-61-13Z" fill="#f5edda"/>
          <path d="m437 422 55 8m-28-5 11-11" strokeWidth="2"/>
        </g>
      </svg>
      <span className="small">{source ? 'Show the page' : 'See the code'}</span>
    </button>
  );
}

const pictures = {
  college: ['media/g-desk.jpg','Lovepreet at his desk',768,1376,'/media/g-desk-480.webp 480w, /media/g-desk.jpg 768w'],
  mohali: ['media/g-boardroom.jpg','Lovepreet with colleagues at a meeting',2000,848,'/media/g-boardroom-480.webp 480w, /media/g-boardroom-800.webp 800w, /media/g-boardroom-1200.webp 1200w, /media/g-boardroom.jpg 2000w'],
  today: ['projects/digithrive-screen-1000.webp','Cohort, the student records application for Digithrive Institute',1000,681,'/projects/digithrive-screen-720.webp 720w, /projects/digithrive-screen-1000.webp 1000w'],
};

export default function Story() {
  const [active, setActive] = useState(chapters[0].id);
  useEffect(() => {
    const entries = chapters.map(({id}) => document.getElementById(id));
    const update = () => {
      const current = entries.filter(el => el.getBoundingClientRect().top <= window.innerHeight * .48);
      setActive((current.at(-1) || entries[0]).id);
    };
    update();
    window.addEventListener('scroll', update, {passive:true});
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <article className="container history">
      <header className="page-head">
        <h1>Our story</h1>
        <p>How a boy who built a website at ten came to open a design studio in Mohali, Punjab.</p>
      </header>
      <StoryIndex active={active} />
      {chapters.map(({id,title,body,link}) => (
        <section key={id} className="chapter" id={id} aria-labelledby={id+'-title'} tabIndex={-1}>
          {pictures[id] ?
            <figure><img src={'/'+pictures[id][0]} alt={pictures[id][1]} width={pictures[id][2]} height={pictures[id][3]} srcSet={pictures[id][4]} sizes="(max-width: 760px) 92vw, min(42vw,720px)" loading="lazy" decoding="async" /></figure>
            : <FirstPage />}
          <div>
            <h2 id={id+'-title'}>{title}</h2>
            {body.map(text => <p key={text}>{text}</p>)}
            {link && (link[1].startsWith('/') ?
              <Link to={link[1]} className="link">{link[0]} <Arrow direction="right" /></Link> :
              <a href={link[1]} className="link" target="_blank" rel="noreferrer">{link[0]} <Arrow /></a>)}
          </div>
        </section>
      ))}
      <div className="chapter-end"><span>Inside Lovelace</span>
        <Link to="/about/">Meet the studio <Arrow direction="right" /></Link>
      </div>
    </article>
  );
}
