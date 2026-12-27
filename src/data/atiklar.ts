interface Experiment {
  id: string;
  title: string;
  note: string;
  links: { label: string; href: string }[];
}

export const atiklar: Experiment[] = [
  {
    id: 'the-other-apphane',
    title: 'The other Apphane',
    note: 'In this design for the homepage, the house is the menu. Pick a lit window to open a project.',
    links: [],
  },
];
