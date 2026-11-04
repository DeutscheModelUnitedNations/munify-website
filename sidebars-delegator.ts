import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';
import { delegatorManual } from './src/lib/appManuals';

const sidebars: SidebarsConfig = {
  delegatorSidebar: [
    // The user manual lives in the app now, next to the pages it explains
    {
      type: 'link',
      label: 'User Manual',
      href: delegatorManual(process.env.DOCUSAURUS_CURRENT_LOCALE ?? 'en'),
    },
    {
      type: 'category',
      label: 'Self-Hosting',
      collapsed: true,
      link: {
        type: 'generated-index',
        title: 'Self-Hosting Guide',
        description: 'Deploy and run DELEGATOR on your own infrastructure.',
        slug: '/selfhost',
      },
      items: [
        'selfhost/getting-started',
      ],
    },
    {
      type: 'category',
      label: 'Developer Documentation',
      collapsed: true,
      link: {
        type: 'generated-index',
        title: 'Developer Documentation',
        description: 'Technical documentation for DELEGATOR developers.',
        slug: '/developer',
      },
      items: [
        'developer/setup',
        'developer/contributing',
      ],
    },
  ],
};

export default sidebars;
