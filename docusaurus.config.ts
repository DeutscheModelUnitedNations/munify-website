import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'MUNify',
  tagline: 'Modern tools for Model United Nations conferences',
  favicon: 'munify/web/favicon.ico',

  // The logos, favicons, manifest and social card come from the MUNify brand
  // package: its assets/ is served as a static directory, so they live at
  // /munify/…, /chase/… and /delegator/… (layout in the package's README).
  staticDirectories: [
    'static',
    'node_modules/@deutschemodelunitednations/munify-brand/assets',
  ],

  // Docusaurus emits only the .ico from `favicon`, so the dark-aware SVG, the
  // iOS home-screen icon, the mask icon and the manifest are declared by hand.
  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/munify/web/favicon.svg',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/munify/web/apple-touch-icon.png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'mask-icon',
        href: '/munify/web/safari-pinned-tab.svg',
        color: '#01548F',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'manifest',
        href: '/munify/web/site.webmanifest',
      },
    },
  ],

  future: {
    v4: true,
  },

  url: 'https://munify.cloud',
  baseUrl: '/',

  organizationName: 'DeutscheModelUnitedNations',
  projectName: 'munify-docs',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    localeConfigs: {
      en: {
        label: 'English',
        htmlLang: 'en-US',
      },
      de: {
        label: 'Deutsch',
        htmlLang: 'de-DE',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: false, // Disable default docs - we use multi-instance
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: 'https://github.com/DeutscheModelUnitedNations/munify-docs/tree/main/',
          blogTitle: 'MUNify Blog',
          blogDescription: 'Updates, releases, and announcements for MUNify',
          postsPerPage: 10,
          blogSidebarTitle: 'Recent Posts',
          blogSidebarCount: 'ALL',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    // CHASE Documentation Instance
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'chase',
        path: 'docs-chase',
        routeBasePath: 'chase',
        sidebarPath: './sidebars-chase.ts',
        editUrl: 'https://github.com/DeutscheModelUnitedNations/munify-docs/tree/main/',
      },
    ],
    // DELEGATOR Documentation Instance
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'delegator',
        path: 'docs-delegator',
        routeBasePath: 'delegator',
        sidebarPath: './sidebars-delegator.ts',
        editUrl: 'https://github.com/DeutscheModelUnitedNations/munify-docs/tree/main/',
      },
    ],
    // Utility Tools Documentation Instance
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'tools',
        path: 'docs-tools',
        routeBasePath: 'tools',
        sidebarPath: './sidebars-tools.ts',
        editUrl: 'https://github.com/DeutscheModelUnitedNations/munify-docs/tree/main/',
      },
    ],
  ],

  themeConfig: {
    image: 'munify/og-card.png',

    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    // Algolia DocSearch - configure after applying at https://docsearch.algolia.com/
    // algolia: {
    //   appId: 'YOUR_APP_ID',
    //   apiKey: 'YOUR_SEARCH_API_KEY',
    //   indexName: 'munify',
    //   contextualSearch: true,
    //   searchPagePath: 'search',
    // },

    navbar: {
      title: 'MUNify',
      logo: {
        alt: 'MUNify Logo',
        src: 'munify/symbol-blue.svg',
        srcDark: 'munify/symbol-white.svg',
      },
      items: [
        // Apps Dropdown
        {
          type: 'dropdown',
          label: 'Apps',
          position: 'left',
          items: [
            {
              type: 'html',
              value: '<span class="dropdown-header">Applications</span>',
            },
            {
              label: 'CHASE',
              to: '/chase',
            },
            {
              label: 'DELEGATOR',
              to: '/delegator',
            },
            {
              type: 'html',
              value: '<hr class="dropdown-separator">',
            },
            {
              type: 'html',
              value: '<span class="dropdown-header">Utilities</span>',
            },
            {
              label: 'Badge Generator',
              to: '/tools/badge-generator/getting-started',
            },
            {
              label: 'Streamline',
              to: '/tools/streamline/getting-started',
            },
            {
              label: 'All Tools',
              to: '/tools',
            },
          ],
        },
        // Documentation Dropdown
        {
          type: 'dropdown',
          label: 'Docs',
          position: 'left',
          items: [
            {
              label: 'CHASE Documentation',
              to: '/chase/user-manual/introduction',
            },
            {
              label: 'DELEGATOR Documentation',
              to: '/delegator/user-manual/introduction',
            },
            {
              label: 'Tools Documentation',
              to: '/tools/badge-generator/getting-started',
            },
          ],
        },
        // Blog
        {
          to: '/blog',
          label: 'Blog',
          position: 'left',
        },
        // About
        {
          to: '/about',
          label: 'About',
          position: 'left',
        },
        // Right side items
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/DeutscheModelUnitedNations',
          'aria-label': 'GitHub',
          position: 'right',
          className: 'header-github-link',
        },
      ],
    },

    footer: {
      style: 'dark',
      links: [
        {
          title: 'Applications',
          items: [
            { label: 'CHASE', to: '/chase' },
            { label: 'DELEGATOR', to: '/delegator' },
            { label: 'Tools', to: '/tools' },
          ],
        },
        {
          title: 'Documentation',
          items: [
            { label: 'CHASE Docs', to: '/chase/user-manual/introduction' },
            { label: 'DELEGATOR Docs', to: '/delegator/user-manual/introduction' },
            { label: 'Contributing', href: 'https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/CONTRIBUTING.md' },
          ],
        },
        {
          title: 'Community',
          items: [
            { label: 'Blog', to: '/blog' },
            { label: 'GitHub', href: 'https://github.com/DeutscheModelUnitedNations' },
            { label: 'DMUN e.V.', href: 'https://dmun.de' },
          ],
        },
        {
          title: 'Legal',
          items: [
            { label: 'Imprint', to: '/imprint' },
            { label: 'Privacy Policy', to: '/privacy' },
          ],
        },
      ],
      copyright: `Copyright ${new Date().getFullYear()} DMUN e.V. Built with Docusaurus.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'typescript', 'tsx'],
    },

    announcementBar: {
      id: 'oss_announcement',
      content: 'MUNify is open source! <a href="https://github.com/DeutscheModelUnitedNations">Star us on GitHub</a>',
      backgroundColor: '#01548F',
      textColor: '#ffffff',
      isCloseable: true,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
