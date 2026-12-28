interface Experiment {
  id: `${string}/${string}`;
  title: string;
  note: string;
  preview?: string;
  film?: { src: string; poster: string };
  links: { label: string; href: string }[];
}

const archiveUrl = 'https://atiklar.apphane.dev/';
const sourceUrl = 'https://github.com/apphane-dev/atiklar/tree/main/';

function archive(id: Experiment['id'], display: 'demo' | 'film') {
  const url = `${archiveUrl}${id}/`;
  const source = { label: 'Source', href: `${sourceUrl}public/${id}` };
  if (display === 'demo') return { id, preview: url, links: [source] };
  return {
    id,
    film: { src: `${url}film.mp4`, poster: `${url}poster.jpg` },
    links: [{ label: 'Open interactive site', href: url }, source],
  };
}

export const games = [
  {
    slug: 'last-bedboat',
    title: 'The Last Bedboat',
    note: 'Tansy caught the school clock in a stitch. Free the hands, brew some moon tea and sail home to her cat.',
  },
  {
    slug: 'winkwater',
    title: 'Winkwater',
    note: 'Turn the floating gardens until the paths meet. Guide Wink to each flower and watch it bloom.',
  },
  {
    slug: 'moonfold',
    title: 'Moonfold',
    note: 'The lake reflects a different path. Swap the two worlds to collect the stars and lead a little wizard home.',
  },
  {
    slug: 'lanternfold',
    title: 'Lanternfold',
    note: 'Drag the coloured blocks to build a path for Pim. If two floors look connected, Pim can walk across.',
  },
  {
    slug: 'drizzlewink',
    title: 'Drizzlewink',
    note: 'Wink is a watering can with feet. Slide the stairs and pull out bridges to reach eight thirsty gardens.',
  },
  {
    slug: 'lanternturn',
    title: 'Lanternturn',
    note: 'Turn the towers until the broken roads line up. Ride a boat and a lift to light the last lantern.',
  },
].map(({ slug, title, note }) => {
  const id = `games/${slug}`;
  return { id, title, note, url: `${archiveUrl}${id}/`, source: sourceUrl + id };
});

export const atiklar: Experiment[] = [
  {
    ...archive('apphane/bosphorus', 'demo'),
    title: 'The other Apphane',
    note: 'In this design for the homepage, the house is the menu. Pick a lit window to open a project.',
  },
  {
    ...archive('ses/tape-recorder', 'film'),
    title: 'ses · Second take',
    note: 'A train crosses a silver river. On the interactive site, a reel-to-reel recorder lets you replay one line of the script. The film is silent.',
  },
  {
    ...archive('kahraman/lighthouse', 'film'),
    title: 'kahraman · Safe Harbour',
    note: 'A ship follows a lighthouse through the fog. On the interactive site, repaint the lighthouse and play the scene. Then remove its name tag and try again.',
  },
];

const ids = new Set<string>();
for (const { id } of [...games, ...atiklar]) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
    throw new Error(`Invalid Atıklar path: ${id}`);
  }
  if (ids.has(id)) throw new Error(`Duplicate Atıklar path: ${id}`);
  ids.add(id);
}
