const photos = {
  portrait: {
    alt: 'Lovepreet Singh beside the red desk lamp in the studio',
    widths: [480, 760, 1120], height: 1400,
  },
  listening: {
    alt: 'Lovepreet listening as a colleague points out a detail on a car print',
    widths: [480, 800, 1200, 1536], height: 1024,
  },
  briefing: {
    alt: 'Lovepreet pausing for a question at the whiteboard',
    widths: [480, 800, 1200, 1536], height: 1024,
  },
  team: {
    alt: 'Lovepreet talking through a sketch with two designers',
    widths: [480, 800, 1200, 1664], height: 936,
  },
  'board-notes': {
    alt: 'Lovepreet underlining a note in blue marker',
    widths: [320, 480, 800], height: 1200,
  },
  proofs: {
    alt: 'Comparing printed closeups of a copper coupé',
    widths: [320, 480, 800], height: 1200,
  },
};

// Native lazy loading can fetch the entire album several screens early.
// Keep the real responsive image as the default for no-script visitors and
// client-side navigation. The static entry removes the spacer before scrolling
// reaches the photo. Its aspect ratio matches the original even before decode.
export function AlbumPhoto({ width, height, ...props }) {
  const spacer = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '"/>'
  );
  return (
    <picture className="album-photo">
      {import.meta.env.SSR && <source media="(scripting: enabled)" srcSet={spacer} />}
      <img {...props} width={width} height={height} loading="lazy" decoding="async" />
    </picture>
  );
}

export default function StudioPhoto({ name, sizes, priority = false, album = false }) {
  const { alt, widths, height } = photos[name];
  const width = widths.at(-1);
  const file = w => '/media/studio-' + name + '-' + w + '.webp';
  const Image = album ? AlbumPhoto : 'img';
  return (
    <Image src={file(480)} srcSet={widths.map(w => file(w) + ' ' + w + 'w').join(', ')}
      sizes={sizes} width={width} height={height} alt={alt}
      loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined}
      decoding="async" />
  );
}
