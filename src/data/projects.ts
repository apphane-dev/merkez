export interface Project {
  /** Slug, also used as the section anchor. */
  id: string;
  name: string;
  /** What it is for, in 2-5 plain words. */
  purpose: string;
  /** Turkish word the project is named after and its meaning. */
  turkish: { word: string; meaning: string };
  tagline: string;
  description: string;
  features: string[];
  install?: { label: string; command: string };
  license?: string;
  platform: string;
  language: string;
  /** The project's own subdomain, when it has a home of its own. */
  home?: string;
  /** Label for the link to `home`; "Visit <name>" when absent. */
  action?: string;
  /** Shown when the project is not under normal development; `href` is the status update. */
  status?: { label: string; href: string };
  links: { label: string; href: string }[];
}

/** Every project id, published or not, that writing and recommendations may point at. */
export const PROJECT_IDS = ['nehir', 'kahraman', 'karkas', 'eczane', 'ses'] as const;
export type ProjectId = (typeof PROJECT_IDS)[number];

/** Human labels for project ids, including rooms not yet listed as cards. */
export const projectLabels: Record<ProjectId, string> = {
  nehir: 'nehir',
  kahraman: 'kahraman',
  karkas: 'karkas',
  eczane: 'eczane',
  ses: 'ses',
};

/** The home address for any project id — used to link mentions back to the room. */
export const projectHomes: Record<ProjectId, string> = {
  nehir: 'https://nehir.apphane.dev',
  kahraman: 'https://kahraman.apphane.dev',
  karkas: 'https://karkas.apphane.dev',
  eczane: 'https://eczane.apphane.dev',
  ses: 'https://ses.apphane.dev',
};

/** Every public project, in display order. */
export const projects: Project[] = [
  {
    id: 'nehir',
    name: 'nehir',
    purpose: 'Window manager',
    turkish: { word: 'nehir', meaning: 'river' },
    tagline: 'Windows keep their width. You scroll between them.',
    description:
      'A tiling window manager for macOS. It puts windows in columns on a horizontal strip, so opening another one does not squeeze the rest.',
    features: [
      'Workspaces on multiple monitors, with hotkeys',
      'An overview of all windows and a command palette',
      'TOML settings that apply when you save',
    ],
    install: {
      label: 'Install with Homebrew',
      command: 'brew install --cask guria/tap/nehir',
    },
    license: 'GPL-2.0-only',
    platform: 'macOS 15+',
    language: 'Swift',
    home: 'https://nehir.apphane.dev',
    status: {
      label: 'Not actively developed',
      href: 'https://github.com/apphane-dev/nehir/discussions/214',
    },
    links: [
      { label: 'GitHub', href: 'https://github.com/apphane-dev/nehir' },
      { label: 'Releases', href: 'https://github.com/apphane-dev/nehir/releases' },
    ],
  },
  {
    id: 'kahraman',
    name: 'kahraman',
    purpose: 'Browser testing',
    turkish: { word: 'kahraman', meaning: 'hero' },
    tagline: 'Browser tests written as the steps a user takes.',
    description:
      'A test library for Storybook and Vitest browser mode. It finds elements by role, accessible name or text, never by CSS selector or test ID.',
    features: [
      'Works with React, Vue, Svelte and other Storybook renderers',
      'Failures list the steps that led to them',
      'Supports Storybook 9, 10 and 11',
    ],
    install: {
      label: 'Add to a Storybook project',
      command: 'npm install --save-dev kahraman',
    },
    license: 'MIT',
    platform: 'Storybook / Vitest',
    language: 'TypeScript',
    home: 'https://kahraman.apphane.dev',
    links: [
      { label: 'GitHub', href: 'https://github.com/apphane-dev/kahraman' },
      { label: 'npm', href: 'https://www.npmjs.com/package/kahraman' },
    ],
  },
  {
    id: 'karkas',
    name: 'karkas',
    purpose: 'Coding agent workflow',
    turkish: { word: 'karkas', meaning: 'framework / skeleton' },
    tagline: 'Give coding agents a way of working in your repository.',
    description:
      'Skills, project rules, specs, a backlog and checks for coding agents. Ask for a change in one sentence. What you agree on stays in Git as plain files.',
    features: [
      'Keeps your stack, commands and task format',
      'Puts your AGENTS.md ahead of its own skills',
      'Built for T3 Code; some steps may not work in other agent tools',
    ],
    license: 'MIT',
    platform: 'Git repositories',
    language: 'Markdown',
    home: 'https://karkas.apphane.dev',
    links: [
      { label: 'GitHub', href: 'https://github.com/apphane-dev/karkas' },
      {
        label: 'Setup guide',
        href: 'https://github.com/apphane-dev/karkas#getting-started',
      },
    ],
  },
  {
    id: 'eczane',
    name: 'eczane',
    purpose: 'On-duty pharmacies',
    turkish: { word: 'eczane', meaning: 'pharmacy' },
    tagline: 'Find a pharmacy open after hours in Antalya.',
    description:
      'Lists the on-duty (nöbetçi) pharmacies across Antalya province, on a map or by district. The roster comes from the Antalya Chamber of Pharmacists and changes at 08:00 each day.',
    features: [
      'Sorts by distance from you',
      'Call or get directions in one tap',
      'Turkish, English, Russian and German',
      'Opens the last loaded list when you are offline',
    ],
    license: 'MIT',
    platform: 'Web',
    language: 'Astro',
    home: 'https://eczane.apphane.dev',
    action: 'Find a pharmacy',
    links: [{ label: 'GitHub', href: 'https://github.com/apphane-dev/eczane' }],
  },
  {
    id: 'ses',
    name: 'ses',
    purpose: 'Voice narration',
    turkish: { word: 'ses', meaning: 'voice / sound' },
    tagline: 'Turn a script into narration in a cloned voice.',
    description:
      'Give it a Markdown script and a short voice sample. It writes a WAV for each section and one for the whole script, all on your own machine.',
    features: [
      'Retries garbled takes and long silences',
      'Re-renders one section after an edit',
      'Works offline after the first run downloads about 2.6 GB of models',
    ],
    install: {
      label: 'Get the source',
      command: 'git clone https://github.com/apphane-dev/ses.git',
    },
    license: 'MIT',
    platform: 'macOS / Linux',
    language: 'Python',
    home: 'https://ses.apphane.dev',
    links: [
      { label: 'GitHub', href: 'https://github.com/apphane-dev/ses' },
      { label: 'Setup guide', href: 'https://github.com/apphane-dev/ses#getting-started' },
    ],
  },
];
