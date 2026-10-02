import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  delegatorSidebar: [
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
          label: 'Participant Guide',
          collapsed: true,
          link: {
            type: 'generated-index',
            title: 'Participant Guide',
            description: 'Documentation for conference participants registering and managing their applications.',
            slug: '/user-manual/participant',
          },
          items: [
            'user-manual/participant/getting-started',
            'user-manual/participant/registration',
            'user-manual/participant/application-status',
          ],
        },
        {
          type: 'category',
          label: 'Supervisor Guide',
          collapsed: true,
          link: {
            type: 'generated-index',
            title: 'Supervisor Guide',
            description: 'Documentation for delegation supervisors managing group registrations.',
            slug: '/user-manual/supervisor',
          },
          items: [
            'user-manual/supervisor/getting-started',
            'user-manual/supervisor/delegation-management',
            'user-manual/supervisor/group-registration',
          ],
        },
        {
          type: 'category',
          label: 'Reviewer Guide',
          collapsed: true,
          link: {
            type: 'generated-index',
            title: 'Reviewer Guide',
            description: 'Documentation for application reviewers.',
            slug: '/user-manual/reviewer',
          },
          items: [
            'user-manual/reviewer/getting-started',
            'user-manual/reviewer/review-queue',
            'user-manual/reviewer/evaluation-criteria',
          ],
        },
        {
          type: 'category',
          label: 'Management Guide',
          collapsed: true,
          link: {
            type: 'doc',
            id: 'user-manual/management/getting-started',
          },
          items: [
            'user-manual/management/getting-started',
            'user-manual/management/statistics',
            'user-manual/management/settings',
            'user-manual/management/seats',
            'user-manual/management/participants',
            'user-manual/management/waiting-list',
            {
              type: 'category',
              label: 'Workflows',
              collapsed: false,
              items: [
                'user-manual/management/assignment',
                'user-manual/management/postal-registration',
                'user-manual/management/payments',
                'user-manual/management/access-flow',
              ],
            },
            {
              type: 'category',
              label: 'Communication',
              collapsed: false,
              items: [
                'user-manual/management/announcements',
                'user-manual/management/calendar',
                'user-manual/management/surveys',
              ],
            },
            {
              type: 'category',
              label: 'Maintenance',
              collapsed: false,
              items: [
                'user-manual/management/plausibility',
                'user-manual/management/cleanup',
                'user-manual/management/helper',
                'user-manual/management/import',
                'user-manual/management/downloads',
              ],
            },
            'user-manual/management/team-management',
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
