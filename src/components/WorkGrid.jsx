import { Link } from 'react-router-dom';
import { caseStudies } from '../data/edition';
import { ProjectArtwork } from './ProjectArtwork';

export default function WorkGrid({ heading: Heading = 'h3' }) {
  return (
    <div className="work-grid">
      {caseStudies.map((p) => (
        <Link
          to={'/work/' + p.id + '/'}
          key={p.id}
          className={'project-link p-' + p.id}
        >
          <div className="work-cover">
            <ProjectArtwork
              kind={'cover-' + p.hero}
              alt={p.name + ' project artwork'}
            />
          </div>
          <div className="work-caption">
            <Heading>{p.name}</Heading>
            <span>{p.discipline}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
