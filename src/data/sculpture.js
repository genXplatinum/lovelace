// Used by both the document preload and the visible fallback.
export function artwork(finish) {
  const path = '/projects/' + finish;
  return {
    src: path + '.webp',
    srcSet: path + '-160.webp 160w, ' + path + '-256.webp 256w, ' + path + '-344.webp 344w, ' + path + '-480.webp 480w, ' + path + '-800.webp 800w, ' + path + '.webp 1244w',
    sizes: 'min(16vw, 308px)',
  };
}
