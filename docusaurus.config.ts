import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type * as OpenApiPlugin from 'docusaurus-plugin-openapi-docs';

const SITE_URL = 'https://docs.replyninja.net';
const MAIN_SITE = 'https://replyninja.net';
const DASHBOARD_API_KEYS = 'https://bot.replyninja.net/developers/api-keys';
const DESCRIPTION =
  'Developer documentation for the ReplyNinja API: manage bots, AI agents, knowledge and follow-up reminders on Facebook, Instagram and WhatsApp from your own systems.';

const config: Config = {
  title: 'ReplyNinja API Docs',
  tagline: 'Manage bots and AI agents from your own systems',
  favicon: 'img/favicon.png',

  url: SITE_URL,
  baseUrl: '/',
  // same URL style as replyninja.net, so canonical URLs and the sitemap agree
  trailingSlash: true,

  organizationName: 'replyninja',
  projectName: 'public-api-docs',

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },

  future: {
    v4: true,
    faster: true,
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  headTags: [
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous'}},
    // so LLM tools find the machine-readable versions of these docs
    {tagName: 'link', attributes: {rel: 'alternate', type: 'text/plain', title: 'llms.txt', href: `${SITE_URL}/llms.txt`}},
    {tagName: 'link', attributes: {rel: 'alternate', type: 'application/yaml', title: 'OpenAPI', href: `${SITE_URL}/openapi.yaml`}},
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': `${MAIN_SITE}/#organization`,
            name: 'ReplyNinja',
            url: MAIN_SITE,
            logo: `${SITE_URL}/img/logo.png`,
          },
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            name: 'ReplyNinja API Docs',
            url: SITE_URL,
            description: DESCRIPTION,
            inLanguage: 'en',
            publisher: {'@id': `${MAIN_SITE}/#organization`},
          },
        ],
      }),
    },
  ],

  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Alexandria:wght@300..800&family=Cairo:wght@600..900&display=swap',
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          docItemComponent: '@theme/ApiItem',
          editUrl: 'https://github.com/replyninja/public-api-docs/edit/master/',
          showLastUpdateTime: true,
        },
        blog: {
          path: 'changelog',
          routeBasePath: 'changelog',
          blogTitle: 'API changelog',
          blogDescription: 'New endpoints, fields and changes to the ReplyNinja API.',
          blogSidebarTitle: 'Changelog',
          blogSidebarCount: 'ALL',
          showReadingTime: false,
          onUntruncatedBlogPosts: 'ignore',
          feedOptions: {type: ['rss', 'atom'], title: 'ReplyNinja API changelog', xslt: true},
        },
        theme: {
          customCss: './src/css/custom.scss',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**', '/search/**', '/changelog/tags/**', '/changelog/archive/**', '/changelog/page/**'],
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    'docusaurus-plugin-sass',
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'api',
        docsPluginId: 'classic',
        config: {
          replyninja: {
            specPath: 'openapi/openapi.yaml',
            outputDir: 'docs/api',
            sidebarOptions: {
              groupPathsBy: 'tag',
              categoryLinkSource: 'tag',
            },
            hideSendButton: false,
            showSchemas: true,
          } satisfies OpenApiPlugin.Options,
        },
      },
    ],
    [
      'docusaurus-plugin-llms',
      {
        title: 'ReplyNinja API',
        description: DESCRIPTION,
        generateLLMsTxt: true,
        generateLLMsFullTxt: true,
        generateMarkdownFiles: true,
        // the reference pages are generated JSX; the OpenAPI file describes them better for an LLM
        ignoreFiles: ['api/**'],
        excludeImports: true,
        removeDuplicateHeadings: true,
        includeOrder: ['index.mdx', 'getting-started/quick-start.mdx', 'getting-started/**', 'concepts/**', 'guides/**', 'llms.mdx'],
        rootContent: [
          'The ReplyNinja API is a REST API for managing ReplyNinja bots, AI agents, knowledge items and reminders.',
          `Base URL: https://api.replyninja.net/public-api/v1. Auth: "Authorization: Bearer <API key>" (keys start with replyninja_sk_live_).`,
          `The complete machine-readable reference is the OpenAPI 3.1 spec: ${SITE_URL}/openapi.yaml`,
        ].join('\n\n'),
      },
    ],
  ],

  themes: [
    'docusaurus-theme-openapi-docs',
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        docsRouteBasePath: '/',
        blogRouteBasePath: '/changelog',
        indexBlog: true,
        highlightSearchTermsOnTargetPage: true,
        searchBarShortcutHint: true,
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    metadata: [
      {name: 'description', content: DESCRIPTION},
      {name: 'keywords', content: 'ReplyNinja API, WhatsApp API, Instagram automation API, Facebook comment bot API, AI agent API, REST API'},
      {name: 'twitter:card', content: 'summary_large_image'},
      {name: 'twitter:site', content: '@replyninjabot'},
      {property: 'og:site_name', content: 'ReplyNinja API Docs'},
    ],
    colorMode: {
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {hideable: true, autoCollapseCategories: true},
    },
    navbar: {
      title: 'Docs',
      logo: {
        alt: 'ReplyNinja',
        src: 'img/logo.png',
        href: '/',
        target: '_self',
        height: 28,
      },
      items: [
        {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Guides'},
        {type: 'docSidebar', sidebarId: 'api', position: 'left', label: 'API reference'},
        {to: '/changelog/', label: 'Changelog', position: 'left'},
        {href: `${MAIN_SITE}/developers/`, label: 'Developers', position: 'right'},
        {href: 'https://github.com/replyninja/public-api-docs', label: 'GitHub', position: 'right'},
        {href: DASHBOARD_API_KEYS, label: 'Get API key', position: 'right', className: 'navbar-cta'},
      ],
    },
    footer: {
      style: 'dark',
      logo: {alt: 'ReplyNinja', src: 'img/logo.png', href: MAIN_SITE, height: 30},
      links: [
        {
          title: 'Docs',
          items: [
            {label: 'Quick start', to: '/getting-started/quick-start/'},
            {label: 'Authentication', to: '/getting-started/authentication/'},
            {label: 'Errors', to: '/concepts/errors/'},
            {label: 'API reference', to: '/api/replyninja-api/'},
            {label: 'OpenAPI spec', href: `${SITE_URL}/openapi.yaml`},
            {label: 'llms.txt', href: `${SITE_URL}/llms.txt`},
          ],
        },
        {
          title: 'ReplyNinja',
          items: [
            {label: 'Website', href: MAIN_SITE},
            {label: 'Developers', href: `${MAIN_SITE}/developers/`},
            {label: 'Pricing', href: `${MAIN_SITE}/#pricing`},
            {label: 'Blog', href: `${MAIN_SITE}/blog/`},
          ],
        },
        {
          title: 'Account',
          items: [
            {label: 'Dashboard', href: 'https://bot.replyninja.net/'},
            {label: 'API keys', href: DASHBOARD_API_KEYS},
            {label: 'Terms of Service', href: `${MAIN_SITE}/terms-and-conditions/`},
            {label: 'Privacy Policy', href: `${MAIN_SITE}/privacy-policy/`},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} ReplyNinja`,
    },
    // code samples in the API reference: the languages our users write, curl first
    languageTabs: [
      {highlight: 'bash', language: 'curl', logoClass: 'curl'},
      {highlight: 'javascript', language: 'nodejs', logoClass: 'nodejs'},
      {highlight: 'python', language: 'python', logoClass: 'python'},
      {highlight: 'php', language: 'php', logoClass: 'php'},
      {highlight: 'go', language: 'go', logoClass: 'go'},
      {highlight: 'java', language: 'java', logoClass: 'java', variant: 'unirest'},
    ],
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['bash', 'json', 'python', 'php', 'go', 'java', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
