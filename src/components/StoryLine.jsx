import { Link } from 'react-router-dom';
import { chapters } from '../data/story';
import { Mark } from './Logo';
import Arrow from './Icon';
import './StoryLine.css';

function Stop({ when }) {
  return <><span className="story-point"><Mark size={25} /></span>{when}</>;
}

// Native radio buttons keep the timeline usable in the static homepage too.
export function StoryPreview() {
  return (
    <div className="story-preview">
      <h2>Inside Lovelace</h2>
      <div className="story-line" role="radiogroup" aria-label="Studio timeline">
        {chapters.map(({ id, when }, i) => (
          <label className="story-stop" key={id}>
            <input type="radio" name="chapter" value={id} defaultChecked={i === 0}
              aria-controls={'intro-' + id} aria-describedby={'text-' + id} />
            <Stop when={when} />
          </label>
        ))}
      </div>
      <div className="story-captions" aria-live="polite" aria-atomic="true">
        {chapters.map(({ id, preview }, i) => (
          <div key={id} id={'intro-' + id}>
            <p id={'text-' + id}>{preview}</p>
            <Link className="link" to={'/story/' + (i ? '#' + id : '')}>
              {i ? 'Read this chapter' : 'Read our story'} <Arrow direction="right" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StoryIndex({ active }) {
  return (
    <nav className="story-line" aria-label="Studio timeline">
      {chapters.map(({ id, when }) => (
        <a href={'#' + id} className="story-stop" key={id} aria-current={active === id ? 'location' : undefined}>
          <Stop when={when} />
        </a>
      ))}
    </nav>
  );
}
