import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  toolsSidebar: [
    {
      type: 'category',
      label: 'Badge Generator',
      collapsed: false,
      link: {
        type: 'generated-index',
        title: 'Badge Generator',
        description: 'Create professional conference badges and placards with ease.',
        slug: '/badge-generator',
      },
      items: [
        'badge-generator/getting-started',
        'badge-generator/templates',
        'badge-generator/customization',
      ],
    },
    {
      type: 'category',
      label: 'Streamline',
      collapsed: false,
      link: {
        type: 'generated-index',
        title: 'Streamline',
        description: 'Orchestration and synchronization of MUNify services.',
        slug: '/streamline',
      },
      items: [
        'streamline/getting-started',
        'streamline/configuration',
      ],
    },
    {
      type: 'category',
      label: 'Developer Documentation',
      collapsed: true,
      link: {
        type: 'generated-index',
        title: 'Tools Developer Documentation',
        description: 'Technical documentation for utility tools developers.',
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
