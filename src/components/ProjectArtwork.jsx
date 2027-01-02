const base = import.meta.env.BASE_URL + 'projects/';

const tiles = {
  kerbolt: [720, 720],
  sleeve: [720, 720],
  field: [640, 790],
  cohort: [660, 750],
  disc: [710, 710],
  'portrait-print': [680, 478],
  courtyard: [720, 540],
};
const detail = {
  'digithrive-screen.webp': [1440, 980],
  'petvet-screen.webp': [1440, 1080],
  'tape-screen.webp': [1800, 1224],
  'courtyard-screen.webp': [1800, 1224],
};

export function ProjectArtwork({
  kind,
  alt = '',
  className = '',
  priority = false,
  critical = false,
  sizes = '(max-width: 620px) 92vw, (max-width: 950px) 46vw, 31vw',
}) {
  if (kind === 'cover-safe-ride') {
    return <img className={'project-art ' + className} src={base + 'cover-safe-ride-small.webp'}
      srcSet={base + 'cover-safe-ride-compact.webp 420w, ' + base + 'cover-safe-ride-small.webp 750w, ' + base + 'cover-safe-ride.webp 1138w'}
      sizes={sizes} width="1138" height="640" alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" />;
  }
  if (kind === 'cover-cohort') {
    return <img className={'project-art ' + className} src={base + 'cohort-card.webp'} width="560" height="294"
      alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" />;
  }
  const file = base + kind;
  const tile = kind.startsWith('tile-') ? tiles[kind.slice(5)] : null;
  const cover = kind.startsWith('cover-');
  const modernCover = ['cover-tape','cover-courtyard','cover-misterlove'].includes(kind);
  const [width, height] = modernCover ? [1536,1024] : tile ?? (cover ? [1500, 1050] : []);
  const srcSet = tile
    ? file + '-compact.webp 256w, ' + file + '-medium.webp 512w, ' + file + '.webp ' + width + 'w'
    : cover
      ? file + '-compact.webp 420w, ' + file + '-small.webp ' + (modernCover ? 768 : 750) + 'w, ' + file + '.webp ' + width + 'w'
      : undefined;

  return (
    <img
      className={'project-art ' + className}
      src={file + (tile ? '-compact' : cover ? '-small' : '') + '.webp'}
      srcSet={srcSet}
      sizes={tile ? 'min(28vw, 28vh, 320px)' : srcSet ? sizes : undefined}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={critical ? 'high' : undefined}
      draggable="false"
      decoding="async"
    />
  );
}

export function RichImage({ file, alt, className = '' }) {
  const [width, height] = detail[file] ?? [];
  return (
    <img
      className={className}
      src={base + file}
      fetchPriority="low"
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
    />
  );
}
