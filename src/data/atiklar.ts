interface Experiment {
  id: `${string}/${string}`;
  title: string;
  note: string;
  preview?: string;
  film?: { src: string; poster: string };
  links: { label: string; href: string }[];
}

function archive(id: Experiment['id'], display: 'demo' | 'film') {
  const url = `https://atiklar.apphane.dev/${id}/`;
  const source = { label: 'Source', href: `https://github.com/apphane-dev/atiklar/tree/main/public/${id}` };
  if (display === 'demo') return { id, preview: url, links: [source] };
  return {
    id,
    film: { src: `${url}film.mp4`, poster: `${url}poster.jpg` },
    links: [{ label: 'Open interactive site', href: url }, source],
  };
}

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
for (const { id } of atiklar) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
    throw new Error(`Invalid Atıklar path: ${id}`);
  }
  if (ids.has(id)) throw new Error(`Duplicate Atıklar path: ${id}`);
  ids.add(id);
}
