const base = import.meta.env.BASE_URL + 'projects/';

export function ProjectArtwork({
  kind,
  alt = '',
  className = '',
  priority = false,
  thumbnail = false,
  sizes = '(max-width: 620px) 100vw, 55vw',
}) {
  const file = base + kind;
  const srcSet = kind.startsWith('cover-')
    ? file + '-small.webp 750w, ' + file + '.webp 1500w'
    : undefined;
  return (
    <img
      className={'project-art ' + className}
      src={file + (thumbnail ? '-thumb.webp' : '.webp')}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      draggable="false"
      decoding="async"
    />
  );
}

export function RichImage({ file, alt, className = '' }) {
  return (
    <img
      className={className}
      src={base + file + '.webp'}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}
