const rotations = { out: -45, down: 90, up: -90, left: 180, right: 0 };
export default function Arrow({ direction = 'out' }) {
  return (
    <svg aria-hidden="true" className={'icon icon--' + direction} viewBox="0 0 24 24" fill="none">
      <path transform={'rotate(' + rotations[direction] + ' 12 12)'}
        d="M3 12h17m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.65" />
    </svg>
  );
}
