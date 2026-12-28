import { useEffect, useRef } from 'react';
import './Reel.css';

export default function Reel({ active, setActive }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (!active) return;
    const el = dialog.current;
    el.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [active]);
  return (
    <>
      <button className="reel-trigger" onClick={() => setActive(true)} aria-haspopup="dialog">
        <span className="reel-sample">
          <img src="/client-preview/film-portfolios/assets/runner.webp" alt="" />
          <svg width="26" height="26" viewBox="0 0 24 24" fill="white" aria-hidden="true">
            <path d="M7 4l13 8-13 8z"/>
          </svg>
        </span>
        <span>Play studio reel <span className="reel-length">00:18</span></span>
      </button>
      <dialog ref={dialog} className="reel-dialog" aria-label="Lovelace studio reel"
        onClose={() => setActive(false)} onClick={e => {if (e.target === dialog.current) dialog.current.close();}}>
        <div><span>Lovelace Design Studio</span>
          <button aria-label="Close reel" onClick={() => dialog.current.close()}>Close ×</button>
        </div>
        {active && <video src="/projects/studio-reel.mp4" controls autoPlay playsInline muted
          aria-label="Silent montage of Lovelace identity, web and motion projects" />}
      </dialog>
    </>
  );
}
