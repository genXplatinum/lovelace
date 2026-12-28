export const filmRoot = import.meta.env.BASE_URL + 'client-preview/film-portfolios/';
export const filmConcepts = [
  {
    name: 'Lovelace Films',
    slug: 'lovelace',
    detail: 'The opening shot fills the screen. A strip of stills lets you move between films without leaving the page.',
  },
  {
    name: 'Lace & Light',
    slug: 'lace-and-light',
    detail: 'A director’s notebook, with handwritten location names and space around each frame.',
  },
  {
    name: 'Misterlove Motion',
    slug: 'misterlove',
    detail: 'The runner cuts across the page in a narrow band of red. The type takes its proportions from a sports poster.',
  },
  {
    name: 'Laceframe',
    slug: 'laceframe',
    detail: 'A white screening room where a producer can find past work in their industry and get straight to the film.',
  },
].map((entry, i) => ({
  ...entry, href: filmRoot + entry.slug + '.html', cover: filmRoot + 'assets/site' + (i + 1) + '.webp',
}));
