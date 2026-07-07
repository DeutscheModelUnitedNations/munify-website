import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  chaseSidebar: [
    {
      type: 'category',
      label: 'User Manual',
      collapsed: false,
      link: {
        type: 'doc',
        id: 'user-manual/introduction',
      },
      items: [
        'user-manual/roles-overview',
        {
          type: 'category',
          label: 'Chair Guide',
          collapsed: true,
          link: {
            type: 'generated-index',
            title: 'Chair Guide',
            description: 'Documentation for conference chairs managing committee sessions.',
            slug: '/user-manual/chair',
          },
          items: [
            'user-manual/chair/getting-started',
            'user-manual/chair/managing-sessions',
            'user-manual/chair/speakers-list',
            'user-manual/chair/voting',
          ],
        },
        {
          type: 'category',
          label: 'Delegate Guide',
          collapsed: true,
          link: {
            type: 'generated-index',
            title: 'Delegate Guide',
            description: 'Documentation for delegates participating in committee sessions.',
            slug: '/user-manual/delegate',
          },
          items: [
            'user-manual/delegate/getting-started',
            'user-manual/delegate/joining-sessions',
            'user-manual/delegate/motions',
          ],
        },
        {
          type: 'category',
          label: 'Admin Guide',
          collapsed: true,
          link: {
            type: 'generated-index',
            title: 'Administrator Guide',
            description: 'Documentation for conference administrators.',
            slug: '/user-manual/admin',
          },
          items: [
            'user-manual/admin/getting-started',
            'user-manual/admin/conference-setup',
            'user-manual/admin/user-management',
          ],
        },
      ],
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
    {
      type: 'category',
      label: 'Developer Documentation',
      collapsed: true,
      link: {
        type: 'generated-index',
        title: 'Developer Documentation',
        description: 'Technical documentation for CHASE developers.',
        slug: '/developer',
      },
      items: [
        'developer/setup',
        'developer/contributing',
        'developer/native-client',
      ],
    },
    'faq',
  ],
};

export default sidebars;
