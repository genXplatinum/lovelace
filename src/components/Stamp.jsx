import { artwork } from '../data/sculpture';

// A paper stamp and a cancellation mark, drawn over the studio sculpture.
export default function Stamp() {
  return <div className="stamp" aria-hidden="true">
    <div className="stamp__paper">
      <img {...artwork('solar')} sizes="120px" width="160" height="160" alt="" />
      <span>Lovelace</span>
    </div>
    <svg viewBox="0 0 198 92" fill="none" stroke="currentColor" strokeWidth="1.4">
      {[27,39,51,63].map(y=><path key={y} d={'M1 '+y+'c40 -20 63 20 105 0'} />)}
      <circle cx="149" cy="46" r="44" /><circle cx="149" cy="46" r="40" />
      <path d="M111 34h76M111 58h76" />
      <g fill="currentColor" stroke="none" textAnchor="middle">
        <text x="149" y="28">MOHALI</text>
        <text x="149" y="51">PUNJAB</text>
        <text x="149" y="75">INDIA</text>
      </g>
    </svg>
  </div>;
}
