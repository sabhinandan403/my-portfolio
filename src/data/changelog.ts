export interface Release {
  version: string;
  date: string;
  changes: string[];
}

/** Newest first. The footer shows the first entry as the current version. */
export const RELEASES: Release[] = [
  {
    version: 'v0.7',
    date: 'Dec 2026',
    changes: [
      'Completely new design, built around a payment sorting machine you can play with',
      'Feel the difference between a 7 second and a 50 millisecond response',
      'Ask a toy version of my AI agent a question',
      'New day and night colours, and a new look for Lisa',
    ],
  },
  {
    version: 'v0.5',
    date: 'Dec 2026',
    changes: [
      'New headline, with my payments work at Pine Labs first',
      'Shorter page: case studies are no longer repeated, and long job lists open on request',
      'Larger text and stronger contrast in both themes',
      'Removed self-rated skill percentages',
      'Smaller chat button on phones, and a preview image for shared links',
    ],
  },
  {
    version: 'v0.4',
    date: 'Dec 2026',
    changes: [
      'Added my new role as a Database Engineer at Pine Labs',
      'New tactile buttons, tabs, filters and form fields, built with the open-source neu components',
      'Moved Lisa, the chat assistant, to a dedicated Cloudflare Worker',
      'Made the site easier to use with a keyboard',
      'Upgraded to React 19 and Tailwind CSS 4',
    ],
  },
  {
    version: 'v0.3',
    date: 'Sep 2026',
    changes: [
      'Added Lisa, an AI assistant that answers questions about my work',
      'Refreshed the experience and projects to match my resume',
    ],
  },
  {
    version: 'v0.1 - v0.2',
    date: 'Aug 2026',
    changes: ['First release, with light and dark themes'],
  },
];

export const PREVIOUS_VERSION = { label: 'v0.3', href: './v0.3/index.html' };
