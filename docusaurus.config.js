// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'JellyRover',
  tagline: 'Everything to build the rover, version by version',
  favicon: 'img/favicon.svg',

  future: {v4: true},

  // GitHub Pages: https://davecastonguay.github.io/rover/
  url: 'https://davecastonguay.github.io',
  baseUrl: '/rover/',
  organizationName: 'davecastonguay',
  projectName: 'rover',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {defaultLocale: 'en', locales: ['en']},

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          // The build book. Each rover version is a frozen snapshot (see README).
          routeBasePath: 'book',
          sidebarPath: './sidebars.js',
          lastVersion: 'current',
          versions: {
            current: {label: 'V1 (building)', badge: true},
          },
        },
        blog: {
          // The build journal: what actually happened, with photos.
          routeBasePath: 'journal',
          path: 'blog',
          blogTitle: 'Build journal',
          blogDescription: 'What we did, what we measured, what broke.',
          blogSidebarTitle: 'All entries',
          blogSidebarCount: 'ALL',
          postsPerPage: 10,
          showReadingTime: false,
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'ignore',
        },
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        docsRouteBasePath: 'book',
        blogRouteBasePath: 'journal',
        indexBlog: true,
        indexPages: true,
        searchContextByPaths: [],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      navbar: {
        title: 'JellyRover',
        logo: {alt: 'JellyRover', src: 'img/favicon.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'book', position: 'left', label: 'Build book'},
          {type: 'doc', docId: 'drawings', position: 'left', label: 'Drawings'},
          {
            type: 'dropdown',
            label: 'Reference',
            position: 'left',
            items: [
              {type: 'doc', docId: 'drawings', label: 'All drawings'},
              {type: 'doc', docId: 'wiring-layout', label: 'Wiring layout (interactive)'},
              {type: 'doc', docId: 'wiring', label: 'Wiring table'},
              {type: 'doc', docId: 'breadboard', label: 'Breadboard'},
              {type: 'doc', docId: 'perfboard', label: 'Perfboard'},
              {type: 'doc', docId: 'cut-list', label: 'Cut list'},
              {type: 'doc', docId: 'full-frame', label: 'Full frame options'},
              {type: 'doc', docId: 'box-options', label: 'Box options'},
              {type: 'doc', docId: 'firmware', label: 'Firmware'},
              {type: 'doc', docId: 'troubleshooting', label: 'Troubleshooting'},
            ],
          },
          {type: 'doc', docId: 'shopping', position: 'left', label: 'Parts'},
          {type: 'doc', docId: 'progress', position: 'left', label: 'Progress'},
          {to: '/journal', label: 'Journal', position: 'left'},
          {type: 'docsVersionDropdown', position: 'right'},
          {href: 'https://github.com/davecastonguay/rover', label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Build book',
            items: [
              {label: 'Overview', to: '/book'},
              {label: 'How to follow', to: '/book/how-to'},
              {label: 'Shopping list', to: '/book/shopping'},
              {label: "What's this part?", to: '/book/parts-guide'},
              {label: 'Build stages', to: '/book/stages/get-ready'},
              {label: 'Wiring', to: '/book/wiring'},
            ],
          },
          {
            title: 'Reference',
            items: [
              {label: 'All drawings', to: '/book/drawings'},
              {label: 'Wiring layout', to: '/book/wiring-layout'},
              {label: 'Breadboard', to: '/book/breadboard'},
              {label: 'Perfboard', to: '/book/perfboard'},
              {label: 'Cut list', to: '/book/cut-list'},
              {label: 'Full frame options', to: '/book/full-frame'},
              {label: 'Box options', to: '/book/box-options'},
            ],
          },
          {
            title: 'Story',
            items: [
              {label: 'Journal', to: '/journal'},
              {label: 'Evolution', to: '/evolution'},
              {label: 'Roadmap', to: '/book/roadmap'},
            ],
          },
        ],
        copyright: 'JellyRover · a father-and-son robotics build',
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['arduino', 'cpp'],
      },
    }),
};

export default config;
