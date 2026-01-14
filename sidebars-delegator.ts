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
          label: 'Participant Care / Project Management',
          collapsed: true,
          link: {
            type: 'doc',
            id: 'user-manual/participant-care/getting-started',
          },
          items: [
            'user-manual/participant-care/getting-started',
            'user-manual/participant-care/project-management',
            'user-manual/participant-care/participant-support',
          ],
        },
        {
          type: 'category',
          label: 'Admin Guide',
          collapsed: true,
          link: {
            type: 'generated-index',
            title: 'Administrator Guide',
            description: 'Documentation for DELEGATOR administrators.',
            slug: '/user-manual/admin',
          },
          items: [
            'user-manual/admin/getting-started',
            'user-manual/admin/conference-configuration',
            'user-manual/admin/reporting',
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
