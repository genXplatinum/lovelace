// Used by both the document preload and the visible fallback.
export function artwork(finish) {
  const path = '/projects/' + finish;
  return {
    src: path + '.webp',
    srcSet: path + '-480.webp 480w, ' + path + '-800.webp 800w, ' + path + '.webp 1244w',
    sizes: 'min(17vw, 326px)',
  };
}
