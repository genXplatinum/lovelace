import './Reel.css';

export default function Reel() {
  return (
    <>
      <button className="reel-trigger" aria-label="Play studio reel, 15 seconds" aria-haspopup="dialog">
        <span className="reel-sample">
          <img src="/projects/reel-thumb.webp?v=3" srcSet="/projects/reel-thumb-192.webp?v=3 192w, /projects/reel-thumb-268.webp?v=3 268w, /projects/reel-thumb.webp?v=3 420w" sizes="(max-width:760px) 80px, clamp(102px,8.5vw,160px)" width="420" height="236" alt="" />
          <svg width="26" height="26" viewBox="0 0 24 24" fill="white" aria-hidden="true">
            <path d="M7 4l13 8-13 8z" />
          </svg>
        </span>
        <span>Studio reel <span className="reel-length">00:15</span></span>
      </button>
      <dialog className="reel-dialog" aria-label="Lovelace studio reel">
        <div><span>Lovelace Design Studio</span><button aria-label="Close reel">Close ×</button></div>
      </dialog>
    </>
  );
}
