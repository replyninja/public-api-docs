import fs from 'node:fs';
import path from 'node:path';
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// docs/api/ is generated from openapi/openapi.yaml by `npm run gen-api` (run before every build).
// It may not exist yet on a fresh clone, so load it only when it's there.
const apiSidebarFile = path.join(__dirname, 'docs/api/sidebar.ts');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const apiItems = fs.existsSync(apiSidebarFile) ? require('./docs/api/sidebar.ts').default.apisidebar : [];

const sidebars: SidebarsConfig = {
  docs: [
    'index',
    {
      type: 'category',
      label: 'Getting started',
      collapsed: false,
      items: [
        'getting-started/quick-start',
        'getting-started/authentication',
        'getting-started/plans',
      ],
    },
    {
      type: 'category',
      label: 'Concepts',
      collapsed: false,
      items: [
        'concepts/permissions',
        'concepts/responses',
        'concepts/errors',
        'concepts/rate-limits',
        'concepts/pagination',
        'concepts/versioning',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      collapsed: false,
      items: [
        'guides/sync-knowledge-from-your-store',
        'guides/bots-for-every-client',
        'guides/follow-up-reminders',
      ],
    },
    'llms',
  ],
  api: apiItems,
};

export default sidebars;
