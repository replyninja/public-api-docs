import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import CodeBlock from '@theme/CodeBlock';
import {usePluginData} from '@docusaurus/useGlobalData';
import styles from './index.module.scss';

type Resource = {title: string; description: string; permalink: string};

const API_KEYS_URL = 'https://bot.replyninja.net/developers/api-keys';

const FIRST_REQUEST = `curl https://api.replyninja.net/public-api/v1/me \\
  -H "Authorization: Bearer $REPLYNINJA_API_KEY"`;

const STEPS = [
  {title: 'Create an API key', text: 'In the dashboard, open Developers → API Keys and give the key only the permissions it needs.'},
  {title: 'Authenticate', text: 'Send the key in the Authorization header of every request, from your server.'},
  {title: 'Start building', text: 'Call any endpoint. Every response has the same shape, with stable error codes.'},
];

const MORE = [
  {title: 'Authentication', text: 'Keys, permissions and keeping them safe.', to: '/getting-started/authentication/'},
  {title: 'Errors', text: 'Every error code and what to do about it.', to: '/concepts/errors/'},
  {title: 'OpenAPI spec', text: 'Import into Postman or Insomnia, or generate a client.', href: 'https://public-api-docs.replyninja.net/openapi.yaml'},
  {title: 'MCP server', text: 'Connect Claude, ChatGPT, Cursor and other AI assistants to your account.', to: '/mcp/'},
  {title: 'Use with AI tools', text: 'llms.txt and Markdown versions of every page.', to: '/llms/'},
  {title: 'Changelog', text: 'New resources, endpoints and fields.', to: '/changelog/'},
  {title: 'Plans', text: 'Available on the Professional and Company plans.', to: '/getting-started/plans/'},
];

function Hero(): ReactNode {
  return (
    <header className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>Developer documentation</p>
          <h1 className={styles.title}>
            Build with <span className={styles.brand}>ReplyNinja</span>
          </h1>
          <p className={styles.lead}>
            Connect your website, CRM, booking system or any tool to ReplyNinja. Everything you need to work with your
            ReplyNinja account from your own code, through a simple and secure REST API.
          </p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/getting-started/quick-start/">
              Get started →
            </Link>
            <Link className="button button--secondary button--outline button--lg" to="/api/replyninja-api/">
              API reference
            </Link>
          </div>
        </div>
        <div className={styles.heroCode}>
          <CodeBlock language="bash" title="Your first request">
            {FIRST_REQUEST}
          </CodeBlock>
        </div>
      </div>
    </header>
  );
}

function Resources(): ReactNode {
  const {resources} = usePluginData('rn-resources') as {resources: Resource[]};
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <h2>Explore the API</h2>
        <p>Each resource has its own permissions and endpoints. We keep adding more.</p>
      </div>
      <div className={styles.grid}>
        {resources.map((r) => (
          <Link key={r.permalink} to={r.permalink} className={styles.card}>
            <span className={styles.badge} aria-hidden="true">
              {r.title.charAt(0)}
            </span>
            <strong>{r.title}</strong>
            <span className={styles.cardText}>{r.description}</span>
            <span className={styles.more}>Learn more →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function QuickStart(): ReactNode {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <h2>Make your first call in minutes</h2>
      </div>
      <ol className={styles.steps}>
        {STEPS.map((s, i) => (
          <li key={s.title} className={styles.step}>
            <span className={styles.stepNumber}>{i + 1}</span>
            <strong>{s.title}</strong>
            <span className={styles.cardText}>{s.text}</span>
          </li>
        ))}
      </ol>
      <div className={styles.center}>
        <Link className="button button--primary" to="/getting-started/quick-start/">
          Read the quick start
        </Link>
        <Link className="button button--secondary button--outline" href={API_KEYS_URL}>
          Get your API key
        </Link>
      </div>
    </section>
  );
}

function More(): ReactNode {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <h2>Everything else you need</h2>
      </div>
      <div className={styles.grid}>
        {MORE.map((m) => (
          <Link key={m.title} to={m.to} href={m.href} className={styles.card}>
            <strong>{m.title}</strong>
            <span className={styles.cardText}>{m.text}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="ReplyNinja API Docs"
      description="Developer documentation for the ReplyNinja API: connect your website, CRM, booking system or any tool to your ReplyNinja account.">
      <Hero />
      <main className={styles.main}>
        <Resources />
        <QuickStart />
        <More />
      </main>
    </Layout>
  );
}
