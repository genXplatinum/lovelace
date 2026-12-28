// The three loops echo the knot on the homepage.
export function Mark({ size = 42, className = '' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" width={size} height={size} className={className} aria-hidden="true">
      {[0, 120, 240].map(angle => (
        <path key={angle} transform={'rotate(' + angle + ' 24 24)'}
          d="M15.15 29.1C8 16 12.6 3 24 3s16 13 8.85 26.1"
          stroke="currentColor" strokeWidth="4.1" strokeLinecap="round" />
      ))}
    </svg>
  );
}
export default function Logo() {
  return <span className="logo"><Mark /><span>Lovelace<br />Design Studio</span></span>;
}
