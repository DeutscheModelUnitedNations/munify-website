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
            'user-manual/chair/committee-setup',
            'user-manual/chair/agenda-status',
            'user-manual/chair/roll-call-attendance',
            'user-manual/chair/speakers-list',
            'user-manual/chair/voting',
            'user-manual/chair/resolutions',
            'user-manual/chair/amendments-review',
            'user-manual/chair/whiteboard',
            'user-manual/chair/presentation-mode',
            'user-manual/chair/statistics',
            'user-manual/chair/ai-assistance',
          ],
        },
        {
          type: 'category',
          label: 'Participant Guide',
          collapsed: true,
          link: {
            type: 'generated-index',
            title: 'Participant Guide',
            description: 'Documentation for delegates, spectators, and non-state actors participating in committee sessions.',
            slug: '/user-manual/participant',
          },
          items: [
            'user-manual/participant/getting-started',
            'user-manual/participant/committee-overview',
            'user-manual/participant/speakers-list',
            'user-manual/participant/voting',
            'user-manual/participant/attendance',
            'user-manual/participant/resolutions-basics',
            'user-manual/participant/writing-resolutions',
            'user-manual/participant/sponsorship-share-codes',
            'user-manual/participant/amendments',
            'user-manual/participant/statistics',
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
            'user-manual/admin/committees-delegations',
            'user-manual/admin/nsa-management',
            'user-manual/admin/users-roles',
            'user-manual/admin/importing-delegator',
            'user-manual/admin/attendance-statistics',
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
    'faq',
  ],
};

export default sidebars;
