import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';
import { chaseManual } from './src/lib/appManuals';

const sidebars: SidebarsConfig = {
  chaseSidebar: [
    // The user manual lives in the app now, next to the pages it explains
    {
      type: 'link',
      label: 'User Manual',
      href: chaseManual(),
    },
    {
      type: 'category',
      label: 'Self-Hosting',
      collapsed: true,
      link: {
        type: 'generated-index',
        title: 'Self-Hosting Guide',
        description: 'Deploy and run CHASE on your own infrastructure.',
        slug: '/selfhost',
      },
      items: [
        'selfhost/getting-started',
      ],
    },
  ],
};

export default sidebars;
