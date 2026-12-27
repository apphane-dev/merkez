interface Experiment {
  id: string;
  title: string;
  note: string;
  preview?: string;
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
];
