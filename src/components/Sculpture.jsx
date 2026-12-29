import { artwork } from '../data/sculpture';

const finishes = ['Iris', 'Solar', 'Jade'];

export default function Sculpture() {
  return (
    <>
      <div className="sculpture" data-ready="false" aria-hidden="true">
        <img className="sculpture__still" {...artwork('iris')} width="1244" height="1244" alt="" fetchPriority="high" draggable="false" />
        <div className="sculpture__live"><div className="sculpture__surface" /></div>
      </div>
      <div className="art-controls">
        <div className="finishes" role="group" aria-label="Sculpture finish">
          {finishes.map((name,i) => (
            <button type="button" key={name} title={name} aria-label={name + ' finish'} aria-pressed={i === 0}><span /></button>
          ))}
        </div>
        <button className="sculpture__toggle" type="button" aria-label="Pause sculpture animation">
          <svg width="22" height="22" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            <path d="M5 4h2.5v10H5zM10.5 4H13v10h-2.5z" />
          </svg>
        </button>
      </div>
    </>
  );
}
