import './SafeRideDemo.css';

const steps = [
  ['01', 'Detect', 'A custom-trained YOLO model recognises bikes, helmets and riders without helmets.'],
  ['02', 'Track', 'BoT-SORT assigns a unique track ID to each bike as it moves through the zone.'],
  ['03', 'Decide', 'Vote across multiple frames, then classify the track as it exits the zone.'],
  ['04', 'Review', 'The dashboard displays zoom views, counts and flagged cases. Snapshots, CSV logs and output video support human review.'],
];

export default function SafeRideDemo({ project }) {
  return <section className="safe-ride-demo" aria-labelledby="safe-ride-heading">
    <div className="safe-ride-heading">
      <span className="small">Computer vision / Built by Lovepreet Singh</span>
      <h1 id="safe-ride-heading" className="case-name">{project.name}</h1>
      <p className="lead">{project.headline}</p>
      <p>AI-powered helmet compliance monitoring on CCTV footage.</p>
    </div>
    <figure className="safe-ride-film">
      <video controls playsInline preload="none" width="1138" height="640"
        poster="/projects/safe-ride-poster.webp" aria-label="30-second Safe Ride helmet monitoring demonstration">
        <source src="/projects/safe-ride-demo.mp4" type="video/mp4" />
        <a href="/projects/safe-ride-demo.mp4">View the demonstration video</a>
      </video>
      <figcaption><span>System demonstration / 30 seconds / Silent</span><span>Traffic imagery and camera details masked for privacy. On-screen figures are from the demonstration, not a measured model accuracy rate.</span></figcaption>
    </figure>
    <section className="safe-ride-process" aria-labelledby="safe-ride-process-title">
      <h2 id="safe-ride-process-title">From detection to review.</h2>
      <p className="safe-ride-brief">{project.brief}</p>
      <ol>{steps.map(([number, title, copy]) =>
        <li key={number}><span className="small" aria-hidden="true">{number}</span><h3>{title}</h3><p>{copy}</p></li>)}</ol>
    </section>
    <div className="safe-ride-stack"><h2>Technology</h2><p>Python / Ultralytics YOLO / OpenCV / BoT-SORT</p></div>
    <div className="safe-ride-context">
      <div><h2>Possible applications</h2><p>Traffic authorities and workplace safety teams could use this prototype to prioritise flagged footage for review. A person would verify each suspected violation; the demo is not an automated enforcement system.</p></div>
      <div><h2>Next experiments</h2><p>Triple-riding detection and mobile phone use while riding are planned, not part of the current demonstration.</p></div>
    </div>
  </section>;
}
