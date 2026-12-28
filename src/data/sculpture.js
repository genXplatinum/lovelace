// Used by both the document preload and the visible fallback.
export function artwork(finish) {
  const path = '/projects/' + finish;
  return {
    src: path + '.webp',
    srcSet: path + '-480.webp 480w, ' + path + '-800.webp 800w, ' + path + '.webp 1244w',
    sizes: '(max-width: 760px) min(96vw, 43svh, 505px), min(54vw, 96svh, 1010px)',
  };
}
