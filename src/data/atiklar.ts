interface Experiment {
  id: string;
  title: string;
  note: string;
  links: { label: string; href: string }[];
}

export const atiklar: Experiment[] = [];
