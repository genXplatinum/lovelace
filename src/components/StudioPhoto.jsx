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

export default function StudioPhoto({ name, sizes, priority = false }) {
  const { alt, widths, height } = photos[name];
  const width = widths.at(-1);
  const file = w => '/media/studio-' + name + '-' + w + '.webp';
  return (
    <img src={file(480)} srcSet={widths.map(w => file(w) + ' ' + w + 'w').join(', ')}
      sizes={sizes} width={width} height={height} alt={alt}
      loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined}
      decoding="async" />
  );
}
