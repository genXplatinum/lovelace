import { useEffect, useRef } from 'react';
import { mountPress } from './press-ticker';
import './Press.css';

// The founder links open the saved clippings. The studio links go to the
// publishers' copies of the release, with its origin identified on each link.
const archive = 'https://misterlove.in/press/';
// Reserve the full ribbon height without decoding its artwork several screens early.
// Without scripting the browser falls straight through to the original images.
function WaitForRibbon() {
  return <source data-ribbon-placeholder="" media="(scripting: enabled)"
    srcSet="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='1'%20height='1'/%3E" />;
}
const story = 'lovepreet-singh-connects-technology-and-design-at-five-rivers-inc-and-lovelace';
const placements = [
  ['economic-times', 'The Economic Times, Lovepreet Singh on cybersecurity, archived excerpt',
    archive + 'economic-times-cybersecurity-commentary/'],
  ['yourstory', 'YourStory, Five River company profile featuring Lovepreet Singh, archived profile',
    archive + 'yourstory-five-river-company-profile/'],
  ['ap', 'AP News, Lovelace press release via EIN Presswire',
    'https://apnews.com/press-release/ein-presswire-newsmatics/press-release-ab04db709196c38aaea1f0cc58f840b2'],
  ['medium', 'Medium, DWI Media profile of Lovepreet Singh, archived article',
    archive + 'dwi-media-youthful-visionary/'],
  ['growth-business', 'GrowthBusiness, Lovepreet Singh founder profile, archived headline',
    archive + 'growth-business-founder-profile/'],
  ['tech-times-india', 'Tech Times India, Lovelace press release via EIN Presswire',
    'https://www.techtimesindia.com/article/948264030-' + story],
  ['the-leader', 'The Leader, Lovelace press release via EIN Presswire',
    'https://www.the-leader.com/press-release/story/130191/' + story + '/'],
  ['national-law-review', 'The National Law Review, Lovelace press release',
    'https://natlawreview.com/press-releases/lovepreet-singh-connects-technology-and-design-five-rivers-inc-and-lovelace'],
  ['news-channel-asia', 'News Channel Asia, Lovelace press release via EIN Presswire',
    'https://www.newschannelasia.com/article/948264030-' + story],
  ['ein-presswire', 'EIN Presswire, original Lovelace press release',
    'https://www.einpresswire.com/article/948264030/' + story],
];

export default function Press() {
  const section = useRef(null);
  useEffect(() => mountPress(section.current), []);
  return (
    <section id="press" ref={section} className="container" aria-label="Lovelace press releases and founder coverage">
      <div className="press-strip">
        <button hidden type="button" className="press-toggle" aria-label="Pause press logos">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            <path className="press-pause" d="M5 4h2.5v10H5zM10.5 4H13v10h-2.5z" />
            <path className="press-play" d="M5 3 15 9 5 15Z" />
          </svg>
        </button>
        <div className="press-window">
          <div className="mastheads">
            <picture className="press-ribbon">
              <WaitForRibbon />
              <source type="image/avif" srcSet="/press/ribbon-1680.avif 1680w, /press/ribbon-2800.avif 2800w"
                sizes="(max-width:840px) max(780px, 135vw), min(93vw, 1800px)" />
              <img src="/press/ribbon.webp" alt="" loading="lazy" width="2800" height="667"
                decoding="async" fetchPriority="low" draggable="false" />
            </picture>
            {placements.map(([mark, label, href]) => (
              <a key={mark} href={href} title={label} target="_blank" rel="noopener noreferrer" draggable="false">
                <picture>
                  <WaitForRibbon />
                  <img className={'masthead-' + mark} src={'/press/' + mark + '.png'} alt={label}
                    draggable="false" loading="lazy" decoding="async" fetchPriority="low" />
                </picture>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
