import { site } from '../data/site';
import Arrow from './Icon';
import './SocialLinks.css';

function SocialIcon({ label }) {
  return (
    <svg className="social__mark" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {label === 'Instagram' ? <>
        <g fill="none" stroke="currentColor" strokeWidth="2.15">
          <rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.65" />
          <circle cx="12" cy="12" r="4.75" />
        </g>
        <circle cx="17.65" cy="6.35" r="1.32" />
      </> : <path fillRule="evenodd" d="M3.4 1.5h17.2a1.9 1.9 0 0 1 1.9 1.9v17.2a1.9 1.9 0 0 1-1.9 1.9H3.4a1.9 1.9 0 0 1-1.9-1.9V3.4a1.9 1.9 0 0 1 1.9-1.9ZM4.7 9.55h3.12v9.76H4.7zM6.27 4.6a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Zm3.56 4.95h2.98v1.33h.04c.41-.78 1.43-1.61 2.94-1.61 3.14 0 3.76 2.07 3.76 4.76v5.28h-3.12v-4.69c0-1.11-.02-2.57-1.61-2.57-1.61 0-1.86 1.22-1.86 2.49v4.77H9.83z" />}
    </svg>
  );
}

export default function SocialLinks({ variant }) {
  return (
    <div className={'social social--' + variant} role="group" aria-label="Follow Lovepreet Singh">
      {site.social.map(({label,href}) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={'Lovepreet Singh on ' + label}>
          <SocialIcon label={label} />
          <span>{label} <Arrow /></span>
        </a>
      ))}
      {variant === 'rail' && <span className="social__follow" aria-hidden="true">Follow</span>}
    </div>
  );
}
