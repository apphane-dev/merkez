interface Experiment {
  id: string;
  title: string;
  note: string;
  preview?: string;
  film?: { src: string; poster: string };
  links: { label: string; href: string }[];
}

export const atiklar: Experiment[] = [
  {
    id: 'the-other-apphane',
    title: 'The other Apphane',
    note: 'In this design for the homepage, the house is the menu. Pick a lit window to open a project.',
    preview: 'https://atiklar.apphane.dev/the-other-apphane/',
    links: [
      { label: 'Source', href: 'https://github.com/apphane-dev/atiklar/tree/main/public/the-other-apphane' },
    ],
  },
  {
    id: 'second-take',
    title: 'ses · Second take',
    note: 'A train crosses a silver river. On the interactive site, a reel-to-reel recorder lets you replay one line of the script. The film is silent.',
    film: {
      src: 'https://atiklar.apphane.dev/second-take/second-take.mp4',
      poster: 'https://atiklar.apphane.dev/second-take/poster.jpg',
    },
    links: [
      { label: 'Open interactive site', href: 'https://atiklar.apphane.dev/second-take/' },
      { label: 'Source', href: 'https://github.com/apphane-dev/atiklar/tree/main/public/second-take' },
    ],
  },
  {
    id: 'safe-harbour',
    title: 'kahraman · Safe Harbour',
    note: 'A ship follows a lighthouse through the fog. On the interactive site, repaint the lighthouse and play the scene. Then remove its name tag and try again.',
    film: {
      src: 'https://atiklar.apphane.dev/safe-harbour/safe-harbour.mp4',
      poster: 'https://atiklar.apphane.dev/safe-harbour/poster.jpg',
    },
    links: [
      { label: 'Open interactive site', href: 'https://atiklar.apphane.dev/safe-harbour/' },
      { label: 'Source', href: 'https://github.com/apphane-dev/atiklar/tree/main/public/safe-harbour' },
    ],
  },
];
